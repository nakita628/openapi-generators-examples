import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getUuidKey() {
  return ['uuid'] as const
}

export function getUuidQueryKey(options?: Parameters<typeof client.uuid.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['uuid', '/uuid', keyArgs] as const
}

export function getUuidQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.get>>['error'], null>,
>(options?: Parameters<typeof client.uuid.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUuidQueryKey>
  >({
    queryKey: getUuidQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.uuid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUuid<
  TData = Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.uuid.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.uuid.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUuidQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostUuid<
  TError = Exclude<Awaited<ReturnType<typeof client.uuid.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.uuid.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.uuid.post>[0]
          options: Parameters<typeof client.uuid.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUuidMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUuidVersionVersionQueryKey(
  params: Parameters<typeof client.uuid.version>[0],
  options?: Parameters<ReturnType<typeof client.uuid.version>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['uuid', '/uuid/version/{version}', params, keyArgs] as const
}

export function getUuidVersionVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.uuid.version>[0],
  options?: Parameters<ReturnType<typeof client.uuid.version>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUuidVersionVersionQueryKey>
  >({
    queryKey: getUuidVersionVersionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.uuid
        .version(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUuidVersionVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.uuid.version>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.uuid.version>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUuidVersionVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.uuid.version>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUuidVersionVersionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
