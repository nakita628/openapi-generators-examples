import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getImagesKey() {
  return ['images'] as const
}

export function getPassportsKey() {
  return ['passports'] as const
}

export function getPassportsIdQueryKey(params: Parameters<typeof client.passports>[0]) {
  return ['passports', '/passports/{id}', params] as const
}

export function getPassportsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.passports>[0],
  options?: Parameters<ReturnType<typeof client.passports>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPassportsIdQueryKey>
  >({
    queryKey: getPassportsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .passports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPassportsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.passports>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.passports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPassportsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.passports>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPassportsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostPassportsIdMutationKey() {
  return ['passports', '/passports/{id}', 'POST'] as const
}

export function getPostPassportsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passports>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.passports>[0]) {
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
      const { data, error } = await client.passports(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostPassportsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.passports>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.passports>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPassportsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getImagesFilenameQueryKey(params: Parameters<typeof client.images>[0]) {
  return ['images', '/images/{filename}', params] as const
}

export function getImagesFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.images>[0],
  options?: Parameters<ReturnType<typeof client.images>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getImagesFilenameQueryKey>
  >({
    queryKey: getImagesFilenameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectImagesFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getImagesFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.images>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getImagesFilenameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutImagesFilenameMutationKey() {
  return ['images', '/images/{filename}', 'PUT'] as const
}

export function getPutImagesFilenameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.images>[0]) {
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
      const { data, error } = await client.images(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutImagesFilename<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutImagesFilenameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteImagesFilenameMutationKey() {
  return ['images', '/images/{filename}', 'DELETE'] as const
}

export function getDeleteImagesFilenameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.images>[0]) {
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
      const { data, error } = await client.images(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteImagesFilename<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.images>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.images>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteImagesFilenameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
