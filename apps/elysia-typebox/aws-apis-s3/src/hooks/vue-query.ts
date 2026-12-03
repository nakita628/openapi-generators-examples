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

export function getWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenKey() {
  return ['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token'] as const
}

export function getBucketKey() {
  return ['{Bucket}'] as const
}

export function getBucketQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Bucket}', '/{Bucket}', toValue(params), keyArgs] as const
}

export function getBucketQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBucket<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getBucketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBucketQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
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

export function getPutBucketMutationKey() {
  return ['{Bucket}', '/{Bucket}', 'PUT'] as const
}

export function getPutBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['put']>[0]
      options?: Parameters<ReturnType<typeof client>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['put']>[0]
            options?: Parameters<ReturnType<typeof client>['put']>[1]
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
  const mutationDefaults = getPutBucketMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBucketMutationKey() {
  return ['{Bucket}', '/{Bucket}', 'DELETE'] as const
}

export function getDeleteBucketMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBucketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBucket<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['delete']>[1]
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
  const mutationDefaults = getDeleteBucketMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadBucketQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{Bucket}', '/{Bucket}', toValue(params)] as const
}

export function getHeadBucketQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadBucketQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadBucket<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['head']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['head']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['head']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['head']>>, { error: null }>['data'],
          ReturnType<typeof getHeadBucketQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadBucketQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).head({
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

export function getBucketKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Bucket}', '/{Bucket}/{Key}', toValue(params), toValue(params2), keyArgs] as const
}

export function getBucketKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getBucketKeyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBucketKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBucketKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBucketKeyQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getPutBucketKeyMutationKey() {
  return ['{Bucket}', '/{Bucket}/{Key}', 'PUT'] as const
}

export function getPutBucketKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBucketKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBucketKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['put']>[1]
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
  const mutationDefaults = getPutBucketKeyMutationOptions<TError, TOnMutateResult>(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBucketKeyMutationKey() {
  return ['{Bucket}', '/{Bucket}/{Key}', 'DELETE'] as const
}

export function getDeleteBucketKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBucketKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBucketKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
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
  const mutationDefaults = getDeleteBucketKeyMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadBucketKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Bucket}', '/{Bucket}/{Key}', toValue(params), toValue(params2), keyArgs] as const
}

export function getHeadBucketKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadBucketKeyQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHeadBucketKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadBucketKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadBucketKeyQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).head({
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

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getPostWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenMutationKey() {
  return [
    'WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
    '/WriteGetObjectResponse#x-amz-request-route&x-amz-request-token',
    'POST',
  ] as const
}

export function getPostWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token']['post']
      >[0]
      options: Parameters<
        (typeof client)['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'WriteGetObjectResponse#x-amz-request-route&x-amz-request-token'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWriteGetObjectResponseXAmzRequestRouteXAmzRequestToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token']['post']
            >[0]
            options: Parameters<
              (typeof client)['WriteGetObjectResponse#x-amz-request-route&x-amz-request-token']['post']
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
  const mutationDefaults =
    getPostWriteGetObjectResponseXAmzRequestRouteXAmzRequestTokenMutationOptions<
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
