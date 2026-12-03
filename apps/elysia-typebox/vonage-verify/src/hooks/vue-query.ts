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

export function getCheckKey() {
  return ['check'] as const
}

export function getControlKey() {
  return ['control'] as const
}

export function getNetworkUnblockKey() {
  return ['network-unblock'] as const
}

export function getPsd2Key() {
  return ['psd2'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getFormatKey() {
  return ['{format}'] as const
}

export function getPostCheckFormatMutationKey() {
  return ['check', '/check/{format}', 'POST'] as const
}

export function getPostCheckFormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.check>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.check>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.check>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.check>['post']>[0]
      options?: Parameters<ReturnType<typeof client.check>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckFormatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.check(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckFormat<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.check>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.check>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.check>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.check>['post']>[0]
            options?: Parameters<ReturnType<typeof client.check>['post']>[1]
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
  const mutationDefaults = getPostCheckFormatMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostControlFormatMutationKey() {
  return ['control', '/control/{format}', 'POST'] as const
}

export function getPostControlFormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.control>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.control>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.control>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.control>['post']>[0]
      options?: Parameters<ReturnType<typeof client.control>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostControlFormatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.control(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostControlFormat<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.control>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.control>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.control>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.control>['post']>[0]
            options?: Parameters<ReturnType<typeof client.control>['post']>[1]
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
  const mutationDefaults = getPostControlFormatMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNetworkUnblockMutationKey() {
  return ['network-unblock', '/network-unblock', 'POST'] as const
}

export function getPostNetworkUnblockMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-unblock']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-unblock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['network-unblock']['post']>[0]
      options?: Parameters<(typeof client)['network-unblock']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworkUnblockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-unblock'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworkUnblock<
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-unblock']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['network-unblock']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['network-unblock']['post']>[0]
            options?: Parameters<(typeof client)['network-unblock']['post']>[1]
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
  const mutationDefaults = getPostNetworkUnblockMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPsd2FormatMutationKey() {
  return ['psd2', '/psd2/{format}', 'POST'] as const
}

export function getPostPsd2FormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.psd2>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.psd2>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.psd2>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.psd2>['post']>[0]
      options?: Parameters<ReturnType<typeof client.psd2>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPsd2FormatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.psd2(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPsd2Format<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.psd2>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.psd2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.psd2>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.psd2>['post']>[0]
            options?: Parameters<ReturnType<typeof client.psd2>['post']>[1]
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
  const mutationDefaults = getPostPsd2FormatMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchFormatQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{format}', toValue(params), keyArgs] as const
}

export function getSearchFormatQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchFormatQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .search(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchFormatQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchFormatQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostFormatMutationKey() {
  return ['{format}', '/{format}', 'POST'] as const
}

export function getPostFormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['post']>[0]
      options?: Parameters<ReturnType<typeof client>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFormatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFormat<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['post']>[0]
            options?: Parameters<ReturnType<typeof client>['post']>[1]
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
  const mutationDefaults = getPostFormatMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
