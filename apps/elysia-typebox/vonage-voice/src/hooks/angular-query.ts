import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getUuidKey() {
  return ['{uuid}'] as const
}

export function getIndexQueryKey(options?: Parameters<typeof client.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['', '/', keyArgs] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostIndexMutationKey() {
  return ['', '/', 'POST'] as const
}

export function getPostIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
        TError,
        { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUuidQueryKey(params: Parameters<typeof client>[0]) {
  return ['{uuid}', '/{uuid}', params] as const
}

export function getUuidQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUuidQueryKey>
  >({
    queryKey: getUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUuid<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUuidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutUuidMutationKey() {
  return ['{uuid}', '/{uuid}', 'PUT'] as const
}

export function getPutUuidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['put']>[0]
      options?: Parameters<ReturnType<typeof client>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['put']>[0]
          options?: Parameters<ReturnType<typeof client>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUuidMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutUuidDtmfMutationKey() {
  return ['{uuid}', '/{uuid}/dtmf', 'PUT'] as const
}

export function getPutUuidDtmfMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['dtmf']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['dtmf']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['dtmf']['put']>[0]
      options?: Parameters<ReturnType<typeof client>['dtmf']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUuidDtmfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).dtmf.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUuidDtmf<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['dtmf']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['dtmf']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['dtmf']['put']>[0]
          options?: Parameters<ReturnType<typeof client>['dtmf']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUuidDtmfMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutUuidStreamMutationKey() {
  return ['{uuid}', '/{uuid}/stream', 'PUT'] as const
}

export function getPutUuidStreamMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['stream']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['stream']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['stream']['put']>[0]
      options?: Parameters<ReturnType<typeof client>['stream']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUuidStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).stream.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUuidStream<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['stream']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['stream']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['stream']['put']>[0]
          options?: Parameters<ReturnType<typeof client>['stream']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUuidStreamMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteUuidStreamMutationKey() {
  return ['{uuid}', '/{uuid}/stream', 'DELETE'] as const
}

export function getDeleteUuidStreamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stream']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['stream']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['stream']['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['stream']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUuidStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).stream.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUuidStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stream']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['stream']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['stream']['delete']>[0]
          options?: Parameters<ReturnType<typeof client>['stream']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUuidStreamMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutUuidTalkMutationKey() {
  return ['{uuid}', '/{uuid}/talk', 'PUT'] as const
}

export function getPutUuidTalkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['talk']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['talk']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['talk']['put']>[0]
      options?: Parameters<ReturnType<typeof client>['talk']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUuidTalkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).talk.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUuidTalk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['talk']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['talk']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['talk']['put']>[0]
          options?: Parameters<ReturnType<typeof client>['talk']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUuidTalkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteUuidTalkMutationKey() {
  return ['{uuid}', '/{uuid}/talk', 'DELETE'] as const
}

export function getDeleteUuidTalkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['talk']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['talk']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['talk']['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['talk']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUuidTalkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).talk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUuidTalk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['talk']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['talk']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['talk']['delete']>[0]
          options?: Parameters<ReturnType<typeof client>['talk']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUuidTalkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
