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

export function getUuidKey() {
  return ['uuid'] as const
}

export function getUuidQueryKey(options?: Parameters<typeof client.uuid.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['uuid', '/uuid', keyArgs] as const
}

export function getUuidQueryOptions(options?: Parameters<typeof client.uuid.get>[0]) {
  return {
    queryKey: getUuidQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.uuid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUuid<
  TData = Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
          ReturnType<typeof getUuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.uuid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUuidQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.uuid.get({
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

export function getPostUuidMutationKey() {
  return ['uuid', '/uuid', 'POST'] as const
}

export function getPostUuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.uuid.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.uuid.post>[0]
      options: Parameters<typeof client.uuid.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uuid.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUuid<
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.uuid.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.uuid.post>[0]
            options: Parameters<typeof client.uuid.post>[1]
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
  const mutationDefaults = getPostUuidMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUuidVersionVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.uuid.version>[0]>,
  options?: Parameters<ReturnType<typeof client.uuid.version>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['uuid', '/uuid/version/{version}', toValue(params), keyArgs] as const
}

export function getUuidVersionVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.uuid.version>[0]>,
  options?: Parameters<ReturnType<typeof client.uuid.version>['get']>[0],
) {
  return {
    queryKey: computed(() => getUuidVersionVersionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.uuid
        .version(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUuidVersionVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.uuid.version>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUuidVersionVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.uuid.version>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUuidVersionVersionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.uuid
          .version(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
