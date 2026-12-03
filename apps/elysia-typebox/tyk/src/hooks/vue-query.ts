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

export function getHelloQueryOptions(options?: Parameters<typeof client.hello.get>[0]) {
  return {
    queryKey: getHelloQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hello.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHello<
  TData = Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hello.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hello.get>>, { error: null }>['data'],
          ReturnType<typeof getHelloQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hello.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHelloQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hello.get({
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

export function getReadyQueryKey() {
  return ['ready', '/ready'] as const
}

export function getReadyQueryOptions(options?: Parameters<typeof client.ready.get>[0]) {
  return {
    queryKey: getReadyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          ReturnType<typeof getReadyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReadyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ready.get({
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

export function getTykApisQueryKey() {
  return ['tyk', '/tyk/apis'] as const
}

export function getTykApisQueryOptions(options?: Parameters<typeof client.tyk.apis.get>[0]) {
  return {
    queryKey: getTykApisQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.apis.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykApis<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.apis.get>>, { error: null }>['data'],
          ReturnType<typeof getTykApisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.apis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykApisQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.apis.get({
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

export function usePostTykApis<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.apis.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.apis.post>[0]
            options?: Parameters<typeof client.tyk.apis.post>[1]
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
  const mutationDefaults = getPostTykApisMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykApisApiIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>,
) {
  return ['tyk', '/tyk/apis/{apiID}', toValue(params)] as const
}

export function getTykApisApiIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykApisApiIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk
        .apis(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykApisApiID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykApisApiIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykApisApiIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk
          .apis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTykApisApiIDMutationKey() {
  return ['tyk', '/tyk/apis/{apiID}', 'PUT'] as const
}

export function getPutTykApisApiIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>) {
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
      const { data, error } = await client.tyk.apis(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTykApisApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTykApisApiIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>) {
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
      const { data, error } = await client.tyk.apis(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykApisApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykApisApiIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykApisApiIDVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/{apiID}/versions', toValue(params), keyArgs] as const
}

export function getTykApisApiIDVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getTykApisApiIDVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk
        .apis(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykApisApiIDVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykApisApiIDVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykApisApiIDVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk
          .apis(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTykApisOasQueryKey(options?: Parameters<typeof client.tyk.apis.oas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas', keyArgs] as const
}

export function getTykApisOasQueryOptions(options?: Parameters<typeof client.tyk.apis.oas.get>[0]) {
  return {
    queryKey: getTykApisOasQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.apis.oas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykApisOas<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.get>>, { error: null }>['data'],
          ReturnType<typeof getTykApisOasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.apis.oas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykApisOasQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.apis.oas.get({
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

export function usePostTykApisOas<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.apis.oas.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.apis.oas.post>[0]
            options?: Parameters<typeof client.tyk.apis.oas.post>[1]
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
  const mutationDefaults = getPostTykApisOasMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykApisOasApiIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}', toValue(params), keyArgs] as const
}

export function getTykApisOasApiIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykApisOasApiIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.apis
        .oas(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykApisOasApiID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykApisOasApiIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykApisOasApiIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.apis
          .oas(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>) {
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
      const { data, error } = await client.tyk.apis.oas(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTykApisOasApiIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>) {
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
      const { data, error } = await client.tyk.apis.oas(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykApisOasApiIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>) {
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
      const { data, error } = await client.tyk.apis.oas(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTykApisOasApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTykApisOasApiIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykApisOasApiIDExportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}/export', toValue(params), keyArgs] as const
}

export function getTykApisOasApiIDExportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0],
) {
  return {
    queryKey: computed(() => getTykApisOasApiIDExportQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.apis
        .oas(toValue(params))
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykApisOasApiIDExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['export']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykApisOasApiIDExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykApisOasApiIDExportQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.apis
          .oas(toValue(params))
          .export.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTykApisOasApiIDVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/{apiID}/versions', toValue(params), keyArgs] as const
}

export function getTykApisOasApiIDVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getTykApisOasApiIDVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.apis
        .oas(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykApisOasApiIDVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.apis.oas>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykApisOasApiIDVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.apis.oas>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykApisOasApiIDVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.apis
          .oas(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTykApisOasExportQueryKey(
  options?: Parameters<typeof client.tyk.apis.oas.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/apis/oas/export', keyArgs] as const
}

export function getTykApisOasExportQueryOptions(
  options?: Parameters<typeof client.tyk.apis.oas.export.get>[0],
) {
  return {
    queryKey: getTykApisOasExportQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.apis.oas.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykApisOasExport<
  TData = Extract<
    Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.tyk.apis.oas.export.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykApisOasExportQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.apis.oas.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykApisOasExportQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.apis.oas.export.get({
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

export function usePostTykApisOasImport<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.apis.oas.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTykApisOasImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykMcpsQueryKey() {
  return ['tyk', '/tyk/mcps'] as const
}

export function getTykMcpsQueryOptions(options?: Parameters<typeof client.tyk.mcps.get>[0]) {
  return {
    queryKey: getTykMcpsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.mcps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykMcps<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.mcps.get>>, { error: null }>['data'],
          ReturnType<typeof getTykMcpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.mcps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykMcpsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.mcps.get({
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

export function usePostTykMcps<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.mcps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.mcps.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.mcps.post>[0]
            options?: Parameters<typeof client.tyk.mcps.post>[1]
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
  const mutationDefaults = getPostTykMcpsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykMcpsApiIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.mcps>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/mcps/{apiID}', toValue(params), keyArgs] as const
}

export function getTykMcpsApiIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.mcps>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykMcpsApiIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk
        .mcps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykMcpsApiID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.mcps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykMcpsApiIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.mcps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykMcpsApiIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk
          .mcps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTykMcpsApiIDMutationKey() {
  return ['tyk', '/tyk/mcps/{apiID}', 'PUT'] as const
}

export function getPutTykMcpsApiIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.mcps>[0]>) {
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
      const { data, error } = await client.tyk.mcps(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTykMcpsApiID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.mcps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTykMcpsApiIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.mcps>[0]>) {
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
      const { data, error } = await client.tyk.mcps(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykMcpsApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.mcps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.mcps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykMcpsApiIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.cache>[0]>) {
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
      const { data, error } = await client.tyk.cache(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykCacheApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.cache>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.cache>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykCacheApiIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.cache.jwks>[0]>) {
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
      const { data, error } = await client.tyk.cache.jwks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykCacheJwksApiID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.cache.jwks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.cache.jwks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykCacheJwksApiIDMutationOptions<TError, TOnMutateResult>(
    params,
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

export function useDeleteTykCacheJwks<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.cache.jwks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykCacheJwksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykCertsQueryKey(options?: Parameters<typeof client.tyk.certs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/certs', keyArgs] as const
}

export function getTykCertsQueryOptions(options?: Parameters<typeof client.tyk.certs.get>[0]) {
  return {
    queryKey: getTykCertsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.certs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykCerts<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.certs.get>>, { error: null }>['data'],
          ReturnType<typeof getTykCertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.certs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykCertsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.certs.get({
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

export function usePostTykCerts<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.certs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.certs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.certs.post>[0]
            options?: Parameters<typeof client.tyk.certs.post>[1]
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
  const mutationDefaults = getPostTykCertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykCertsCertIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.certs>[0]>,
) {
  return ['tyk', '/tyk/certs/{certID}', toValue(params)] as const
}

export function getTykCertsCertIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.certs>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.certs>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykCertsCertIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk
        .certs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykCertsCertID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.certs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykCertsCertIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.certs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykCertsCertIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk
          .certs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.certs>[0]>) {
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
      const { data, error } = await client.tyk.certs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykCertsCertID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.certs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.certs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykCertsCertIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTykDebug<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.debug.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.debug.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.debug.post>[0]
            options?: Parameters<typeof client.tyk.debug.post>[1]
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
  const mutationDefaults = getPostTykDebugMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykKeysQueryKey() {
  return ['tyk', '/tyk/keys'] as const
}

export function getTykKeysQueryOptions(options?: Parameters<typeof client.tyk.keys.get>[0]) {
  return {
    queryKey: getTykKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykKeys<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.keys.get>>, { error: null }>['data'],
          ReturnType<typeof getTykKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.keys.get({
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

export function usePostTykKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.keys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.keys.post>[0]
            options?: Parameters<typeof client.tyk.keys.post>[1]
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
  const mutationDefaults = getPostTykKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykKeysKeyIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/keys/{keyID}', toValue(params), keyArgs] as const
}

export function getTykKeysKeyIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykKeysKeyIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk
        .keys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykKeysKeyID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykKeysKeyIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykKeysKeyIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk
          .keys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutTykKeysKeyIDMutationKey() {
  return ['tyk', '/tyk/keys/{keyID}', 'PUT'] as const
}

export function getPutTykKeysKeyIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>) {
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
      const { data, error } = await client.tyk.keys(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTykKeysKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTykKeysKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTykKeysKeyIDMutationKey() {
  return ['tyk', '/tyk/keys/{keyID}', 'POST'] as const
}

export function getPostTykKeysKeyIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>) {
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
      const { data, error } = await client.tyk.keys(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTykKeysKeyID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTykKeysKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>) {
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
      const { data, error } = await client.tyk.keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykKeysKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTykKeysCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.keys.create.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.keys.create.post>[0]
            options?: Parameters<typeof client.tyk.keys.create.post>[1]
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
  const mutationDefaults = getPostTykKeysCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys.policy>[0]>) {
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
      const { data, error } = await client.tyk.keys.policy(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTykKeysPolicyKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.keys.policy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.keys.policy>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTykKeysPolicyKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTykKeysPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.keys.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTykKeysPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykOauthClientsApiIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
) {
  return ['tyk', '/tyk/oauth/clients/{apiID}', toValue(params)] as const
}

export function getTykOauthClientsApiIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.oauth.clients>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykOauthClientsApiIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.oauth
        .clients(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykOauthClientsApiID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykOauthClientsApiIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.oauth.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykOauthClientsApiIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.oauth
          .clients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTykOauthClientsApiIDKeyNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
) {
  return ['tyk', '/tyk/oauth/clients/{apiID}/{keyName}', toValue(params), toValue(params2)] as const
}

export function getTykOauthClientsApiIDKeyNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykOauthClientsApiIDKeyNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.oauth
        .clients(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykOauthClientsApiIDKeyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykOauthClientsApiIDKeyNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykOauthClientsApiIDKeyNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.oauth
          .clients(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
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
      const { data, error } = await client.tyk.oauth
        .clients(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTykOauthClientsApiIDKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTykOauthClientsApiIDKeyNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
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
      const { data, error } = await client.tyk.oauth
        .clients(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykOauthClientsApiIDKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykOauthClientsApiIDKeyNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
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
        .clients(toValue(params))(toValue(params2))
        .rotate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTykOauthClientsApiIDKeyNameRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['rotate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTykOauthClientsApiIDKeyNameRotateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykOauthClientsApiIDKeyNameTokensQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tyk',
    '/tyk/oauth/clients/{apiID}/{keyName}/tokens',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTykOauthClientsApiIDKeyNameTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTykOauthClientsApiIDKeyNameTokensQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.oauth
        .clients(toValue(params))(toValue(params2))
        .tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykOauthClientsApiIDKeyNameTokens<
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
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.tyk.oauth.clients>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTykOauthClientsApiIDKeyNameTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tyk.oauth.clients>>['tokens']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTykOauthClientsApiIDKeyNameTokensQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.oauth
          .clients(toValue(params))(toValue(params2))
          .tokens.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTykOauthClientsApisAppIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/oauth/clients/apis/{appID}', toValue(params), keyArgs] as const
}

export function getTykOauthClientsApisAppIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients.apis>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykOauthClientsApisAppIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.oauth.clients
        .apis(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykOauthClientsApisAppID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.clients.apis>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykOauthClientsApisAppIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.oauth.clients.apis>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykOauthClientsApisAppIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.oauth.clients
          .apis(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostTykOauthClientsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.clients.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTykOauthClientsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.refresh>[0]>) {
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
      const { data, error } = await client.tyk.oauth.refresh(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykOauthRefreshKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.oauth.refresh>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.oauth.refresh>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykOauthRefreshKeyNameMutationOptions<TError, TOnMutateResult>(
    params,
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

export function usePostTykOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTykOauthRevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostTykOauthRevokeAll<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.revoke_all.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTykOauthRevokeAllMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteTykOauthTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.oauth.tokens.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykOauthTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykOrgKeysQueryKey(options?: Parameters<typeof client.tyk.org.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/org/keys', keyArgs] as const
}

export function getTykOrgKeysQueryOptions(options?: Parameters<typeof client.tyk.org.keys.get>[0]) {
  return {
    queryKey: getTykOrgKeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.org.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykOrgKeys<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.org.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.org.keys.get>>, { error: null }>['data'],
          ReturnType<typeof getTykOrgKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.org.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykOrgKeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.org.keys.get({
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

export function getTykOrgKeysKeyIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/org/keys/{keyID}', toValue(params), keyArgs] as const
}

export function getTykOrgKeysKeyIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykOrgKeysKeyIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.org
        .keys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykOrgKeysKeyID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykOrgKeysKeyIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.org.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykOrgKeysKeyIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.org
          .keys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>) {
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
      const { data, error } = await client.tyk.org.keys(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTykOrgKeysKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>) {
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
      const { data, error } = await client.tyk.org.keys(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTykOrgKeysKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>) {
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
      const { data, error } = await client.tyk.org.keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykOrgKeysKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.org.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.org.keys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykOrgKeysKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykPoliciesQueryKey() {
  return ['tyk', '/tyk/policies'] as const
}

export function getTykPoliciesQueryOptions(
  options?: Parameters<typeof client.tyk.policies.get>[0],
) {
  return {
    queryKey: getTykPoliciesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.policies.get>>, { error: null }>['data'],
          ReturnType<typeof getTykPoliciesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykPoliciesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.policies.get({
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

export function usePostTykPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.policies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tyk.policies.post>[0]
            options?: Parameters<typeof client.tyk.policies.post>[1]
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
  const mutationDefaults = getPostTykPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykPoliciesPolIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.policies>[0]>,
) {
  return ['tyk', '/tyk/policies/{polID}', toValue(params)] as const
}

export function getTykPoliciesPolIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.policies>[0]>,
  options?: Parameters<ReturnType<typeof client.tyk.policies>['get']>[0],
) {
  return {
    queryKey: computed(() => getTykPoliciesPolIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk
        .policies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTykPoliciesPolID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.policies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTykPoliciesPolIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tyk.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTykPoliciesPolIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk
          .policies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.policies>[0]>) {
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
      const { data, error } = await client.tyk.policies(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTykPoliciesPolID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.policies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTykPoliciesPolIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.tyk.policies>[0]>) {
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
      const { data, error } = await client.tyk.policies(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTykPoliciesPolID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tyk.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tyk.policies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTykPoliciesPolIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykReloadQueryKey(options?: Parameters<typeof client.tyk.reload.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/reload', keyArgs] as const
}

export function getTykReloadQueryOptions(options?: Parameters<typeof client.tyk.reload.get>[0]) {
  return {
    queryKey: getTykReloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.reload.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykReload<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.reload.get>>, { error: null }>['data'],
          ReturnType<typeof getTykReloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.reload.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykReloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.reload.get({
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

export function getTykReloadGroupQueryKey() {
  return ['tyk', '/tyk/reload/group'] as const
}

export function getTykReloadGroupQueryOptions(
  options?: Parameters<typeof client.tyk.reload.group.get>[0],
) {
  return {
    queryKey: getTykReloadGroupQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.reload.group.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykReloadGroup<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.reload.group.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.reload.group.get>>, { error: null }>['data'],
          ReturnType<typeof getTykReloadGroupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.reload.group.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykReloadGroupQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.reload.group.get({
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

export function getPostListenPathTykBatchMutationKey() {
  return ['{listen_path}', '/{listen_path}/tyk/batch', 'POST'] as const
}

export function getPostListenPathTykBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).tyk.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostListenPathTykBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['tyk']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostListenPathTykBatchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTykSchemaQueryKey(options?: Parameters<typeof client.tyk.schema.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tyk', '/tyk/schema', keyArgs] as const
}

export function getTykSchemaQueryOptions(options?: Parameters<typeof client.tyk.schema.get>[0]) {
  return {
    queryKey: getTykSchemaQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.tyk.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTykSchema<
  TData = Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tyk.schema.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.tyk.schema.get>>, { error: null }>['data'],
          ReturnType<typeof getTykSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tyk.schema.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTykSchemaQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.tyk.schema.get({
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
