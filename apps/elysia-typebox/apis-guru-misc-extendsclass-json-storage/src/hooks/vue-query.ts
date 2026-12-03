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

export function getBinKey() {
  return ['bin'] as const
}

export function getPostBinMutationKey() {
  return ['bin', '/bin', 'POST'] as const
}

export function getPostBinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bin.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.bin.post>[0]
      options?: Parameters<typeof client.bin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBin<
  TError = Exclude<Awaited<ReturnType<typeof client.bin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.bin.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.bin.post>[0]
            options?: Parameters<typeof client.bin.post>[1]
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
  const mutationDefaults = getPostBinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBinIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>) {
  return ['bin', '/bin/{id}', toValue(params)] as const
}

export function getBinIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>,
  options?: Parameters<ReturnType<typeof client.bin>['get']>[0],
) {
  return {
    queryKey: computed(() => getBinIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .bin(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBinId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBinIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bin>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBinIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .bin(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutBinIdMutationKey() {
  return ['bin', '/bin/{id}', 'PUT'] as const
}

export function getPutBinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bin>['put']>[0]
      options?: Parameters<ReturnType<typeof client.bin>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBinIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bin(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bin>['put']>[0]
            options?: Parameters<ReturnType<typeof client.bin>['put']>[1]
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
  const mutationDefaults = getPutBinIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBinIdMutationKey() {
  return ['bin', '/bin/{id}', 'DELETE'] as const
}

export function getDeleteBinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bin>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bin>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBinIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bin(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bin>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bin>['delete']>[1]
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
  const mutationDefaults = getDeleteBinIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBinIdMutationKey() {
  return ['bin', '/bin/{id}', 'PATCH'] as const
}

export function getPatchBinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bin>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.bin>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBinIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bin(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bin>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.bin>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.bin>['patch']>[1]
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
  const mutationDefaults = getPatchBinIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
