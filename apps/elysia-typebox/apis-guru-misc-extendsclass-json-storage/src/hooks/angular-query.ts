import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostBin<
  TError = Exclude<Awaited<ReturnType<typeof client.bin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bin.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.bin.post>[0]
          options?: Parameters<typeof client.bin.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBinMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBinIdQueryKey(params: Parameters<typeof client.bin>[0]) {
  return ['bin', '/bin/{id}', params] as const
}

export function getBinIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bin>[0],
  options?: Parameters<ReturnType<typeof client.bin>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBinIdQueryKey>
  >({
    queryKey: getBinIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .bin(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBinId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.bin>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBinIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bin>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBinIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutBinIdMutationKey() {
  return ['bin', '/bin/{id}', 'PUT'] as const
}

export function getPutBinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bin>[0]) {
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
      const { data, error } = await client.bin(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bin>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bin>['put']>[0]
          options?: Parameters<ReturnType<typeof client.bin>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutBinIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteBinIdMutationKey() {
  return ['bin', '/bin/{id}', 'DELETE'] as const
}

export function getDeleteBinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bin>[0]) {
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
      const { data, error } = await client.bin(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bin>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBinIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchBinIdMutationKey() {
  return ['bin', '/bin/{id}', 'PATCH'] as const
}

export function getPatchBinIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bin>[0]) {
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
      const { data, error } = await client.bin(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.bin>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBinIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
