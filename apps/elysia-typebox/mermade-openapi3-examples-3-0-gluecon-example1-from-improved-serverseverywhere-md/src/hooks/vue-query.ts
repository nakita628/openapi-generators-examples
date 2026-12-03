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

export function getImagesKey() {
  return ['images'] as const
}

export function getPassportsKey() {
  return ['passports'] as const
}

export function getPassportsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.passports>[0]>,
) {
  return ['passports', '/passports/{id}', toValue(params)] as const
}

export function getPassportsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.passports>[0]>,
  options?: Parameters<ReturnType<typeof client.passports>['get']>[0],
) {
  return {
    queryKey: computed(() => getPassportsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .passports(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePassportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.passports>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPassportsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.passports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPassportsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .passports(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostPassportsIdMutationKey() {
  return ['passports', '/passports/{id}', 'POST'] as const
}

export function getPostPassportsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passports>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.passports>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.passports>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.passports>['post']>[0]
      options?: Parameters<ReturnType<typeof client.passports>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPassportsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.passports(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPassportsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passports>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.passports>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.passports>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.passports>['post']>[0]
            options?: Parameters<ReturnType<typeof client.passports>['post']>[1]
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
  const mutationDefaults = getPostPassportsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getImagesFilenameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
) {
  return ['images', '/images/{filename}', toValue(params)] as const
}

export function getImagesFilenameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: Parameters<ReturnType<typeof client.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getImagesFilenameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useImagesFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getImagesFilenameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getImagesFilenameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutImagesFilenameMutationKey() {
  return ['images', '/images/{filename}', 'PUT'] as const
}

export function getPutImagesFilenameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.images>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.images>['put']>[0]
      options?: Parameters<ReturnType<typeof client.images>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutImagesFilenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutImagesFilename<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.images>['put']>[0]
            options?: Parameters<ReturnType<typeof client.images>['put']>[1]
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
  const mutationDefaults = getPutImagesFilenameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteImagesFilenameMutationKey() {
  return ['images', '/images/{filename}', 'DELETE'] as const
}

export function getDeleteImagesFilenameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteImagesFilenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.images(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteImagesFilename<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.images>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.images>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.images>['delete']>[1]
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
  const mutationDefaults = getDeleteImagesFilenameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
