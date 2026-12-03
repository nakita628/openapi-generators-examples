import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getAnythingStringsQueryKey() {
  return ['anything', '/anything/strings'] as const
}

export function getAnythingStringsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(options?: Parameters<typeof client.anything.strings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingStringsQueryKey>
  >({
    queryKey: getAnythingStringsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.anything.strings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnythingStrings<
  TData = Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAnythingStringsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.strings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingStringsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutAnythingStringsMutationKey() {
  return ['anything', '/anything/strings', 'PUT'] as const
}

export function getPutAnythingStringsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.strings.put>[0]
      options?: Parameters<typeof client.anything.strings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.strings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.anything.strings.put>[0]
            options?: Parameters<typeof client.anything.strings.put>[1]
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
    const mutationDefaults = getPutAnythingStringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingStringsMutationKey() {
  return ['anything', '/anything/strings', 'POST'] as const
}

export function getPostAnythingStringsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.strings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.strings.post>[0]
      options?: Parameters<typeof client.anything.strings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.strings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.strings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.strings.post>[0]
            options?: Parameters<typeof client.anything.strings.post>[1]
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
    const mutationDefaults = getPostAnythingStringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
