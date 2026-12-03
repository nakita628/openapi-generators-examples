import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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
>(params: Parameters<typeof client.check>[0]) {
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
      const { data, error } = await client.check(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCheckFormat<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.check>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.check>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCheckFormatMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostControlFormatMutationKey() {
  return ['control', '/control/{format}', 'POST'] as const
}

export function getPostControlFormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.control>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.control>[0]) {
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
      const { data, error } = await client.control(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostControlFormat<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.control>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.control>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostControlFormatMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostNetworkUnblock<
  TError = Exclude<Awaited<ReturnType<(typeof client)['network-unblock']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetworkUnblockMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPsd2FormatMutationKey() {
  return ['psd2', '/psd2/{format}', 'POST'] as const
}

export function getPostPsd2FormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.psd2>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.psd2>[0]) {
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
      const { data, error } = await client.psd2(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPsd2Format<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.psd2>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.psd2>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPsd2FormatMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSearchFormatQueryKey(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{format}', params, keyArgs] as const
}

export function getSearchFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchFormatQueryKey>
  >({
    queryKey: getSearchFormatQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .search(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSearchFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.search>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchFormatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchFormatQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostFormatMutationKey() {
  return ['{format}', '/{format}', 'POST'] as const
}

export function getPostFormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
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
      const { data, error } = await client(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFormat<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['post']>[0]
            options?: Parameters<ReturnType<typeof client>['post']>[1]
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
    const mutationDefaults = getPostFormatMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
