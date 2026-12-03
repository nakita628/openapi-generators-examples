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

export function getAssetsKey() {
  return ['assets'] as const
}

export function getRenderKey() {
  return ['render'] as const
}

export function getAssetsRenderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.assets.render>[0]>,
) {
  return ['assets', '/assets/render/{id}', toValue(params)] as const
}

export function getAssetsRenderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets.render>[0]>,
  options?: Parameters<ReturnType<typeof client.assets.render>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsRenderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.assets
        .render(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsRenderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets.render>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsRenderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets.render>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsRenderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.assets
          .render(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssetsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>) {
  return ['assets', '/assets/{id}', toValue(params)] as const
}

export function getAssetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssetsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssetsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAssetsIdMutationKey() {
  return ['assets', '/assets/{id}', 'DELETE'] as const
}

export function getDeleteAssetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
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
  const mutationDefaults = getDeleteAssetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRenderMutationKey() {
  return ['render', '/render', 'POST'] as const
}

export function getPostRenderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.render.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.render.post>[0]
      options?: Parameters<typeof client.render.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.render.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRender<
  TError = Exclude<Awaited<ReturnType<typeof client.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.render.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.render.post>[0]
            options?: Parameters<typeof client.render.post>[1]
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
  const mutationDefaults = getPostRenderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRenderIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.render>[0]>) {
  return ['render', '/render/{id}', toValue(params)] as const
}

export function getRenderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.render>[0]>,
  options?: Parameters<ReturnType<typeof client.render>['get']>[0],
) {
  return {
    queryKey: computed(() => getRenderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .render(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRenderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.render>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.render>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.render>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.render>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.render>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRenderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.render>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRenderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .render(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
