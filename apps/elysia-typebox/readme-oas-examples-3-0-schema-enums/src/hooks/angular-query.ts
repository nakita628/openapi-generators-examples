import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectAnythingStrings<
  TData = Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.anything.strings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingStringsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPutAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.anything.strings.put>[0]
          options?: Parameters<typeof client.anything.strings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAnythingStringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.anything.strings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.anything.strings.post>[0]
          options?: Parameters<typeof client.anything.strings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingStringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
