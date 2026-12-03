import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAuthinfoKey() {
  return ['authinfo'] as const
}

export function getBlobsKey() {
  return ['blobs'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getItemsKey() {
  return ['items'] as const
}

export function getKeysKey() {
  return ['keys'] as const
}

export function getKvpairsKey() {
  return ['kvpairs'] as const
}

export function getLocationrulesKey() {
  return ['locationrules'] as const
}

export function getLocationsKey() {
  return ['locations'] as const
}

export function getPresencesKey() {
  return ['presences'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getSetsKey() {
  return ['sets'] as const
}

export function getSpotsKey() {
  return ['spots'] as const
}

export function getSpotsetsKey() {
  return ['spotsets'] as const
}

export function getSubscriptionsKey() {
  return ['subscriptions'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getAuthinfoQueryKey() {
  return ['authinfo', '/authinfo'] as const
}

export function getAuthinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.authinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authinfo.get>>['error'], null>,
>(options?: Parameters<typeof client.authinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.authinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAuthinfoQueryKey>
  >({
    queryKey: getAuthinfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.authinfo.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAuthinfo<
  TData = Extract<Awaited<ReturnType<typeof client.authinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.authinfo.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.authinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAuthinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.authinfo.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAuthinfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getBlobsQueryKey(options?: Parameters<typeof client.blobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blobs', '/blobs', keyArgs] as const
}

export function getBlobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.blobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blobs.get>>['error'], null>,
>(options?: Parameters<typeof client.blobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.blobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlobsQueryKey>
  >({
    queryKey: getBlobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectBlobs<
  TData = Extract<Awaited<ReturnType<typeof client.blobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostBlobsMutationKey() {
  return ['blobs', '/blobs', 'POST'] as const
}

export function getPostBlobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.blobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.blobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.blobs.post>[0]
      options?: Parameters<typeof client.blobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBlobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBlobs<
  TError = Exclude<Awaited<ReturnType<typeof client.blobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.blobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.blobs.post>[0]
          options?: Parameters<typeof client.blobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBlobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBlobsIdQueryKey(params: Parameters<typeof client.blobs>[0]) {
  return ['blobs', '/blobs/{id}', params] as const
}

export function getBlobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.blobs>[0],
  options?: Parameters<ReturnType<typeof client.blobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.blobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlobsIdQueryKey>
  >({
    queryKey: getBlobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBlobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.blobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.blobs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.blobs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBlobsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteBlobsIdMutationKey() {
  return ['blobs', '/blobs/{id}', 'DELETE'] as const
}

export function getDeleteBlobsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.blobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.blobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.blobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBlobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteBlobsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.blobs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.blobs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.blobs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.blobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBlobsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getBlobsIdDownloadFilenameQueryKey(
  params: Parameters<typeof client.blobs>[0],
  params2: Parameters<ReturnType<typeof client.blobs>['download']>[0],
) {
  return ['blobs', '/blobs/{id}/download/{filename}', params, params2] as const
}

export function getBlobsIdDownloadFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blobs>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blobs>['download']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.blobs>[0],
  params2: Parameters<ReturnType<typeof client.blobs>['download']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.blobs>['download']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.blobs>['download']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBlobsIdDownloadFilenameQueryKey>
  >({
    queryKey: getBlobsIdDownloadFilenameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .blobs(params)
        .download(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectBlobsIdDownloadFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blobs>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.blobs>['download']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.blobs>[0],
  params2: () => Parameters<ReturnType<typeof client.blobs>['download']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.blobs>['download']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBlobsIdDownloadFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.blobs>['download']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBlobsIdDownloadFilenameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPostBlobsIdUploadMutationKey() {
  return ['blobs', '/blobs/{id}/upload', 'POST'] as const
}

export function getPostBlobsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blobs>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.blobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.blobs>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.blobs>['upload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.blobs>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBlobsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.blobs(params).upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostBlobsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.blobs>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.blobs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.blobs>['upload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.blobs>['upload']['post']>[0]
          options?: Parameters<ReturnType<typeof client.blobs>['upload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBlobsIdUploadMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getEventsIdQueryKey(params: Parameters<typeof client.events>[0]) {
  return ['events', '/events/{id}', params] as const
}

export function getEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsIdQueryKey>
  >({
    queryKey: getEventsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.events>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getItemsQueryKey(options?: Parameters<typeof client.items.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['items', '/items', keyArgs] as const
}

export function getItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.items.get>>['error'], null>,
>(options?: Parameters<typeof client.items.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.items.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsQueryKey>
  >({
    queryKey: getItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectItems<
  TData = Extract<Awaited<ReturnType<typeof client.items.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.items.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.items.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.items.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostItemsMutationKey() {
  return ['items', '/items', 'POST'] as const
}

export function getPostItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.items.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.items.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.items.post>[0]
      options?: Parameters<typeof client.items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostItems<
  TError = Exclude<Awaited<ReturnType<typeof client.items.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.items.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.items.post>[0]
          options?: Parameters<typeof client.items.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostItemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getItemsIdQueryKey(params: Parameters<typeof client.items>[0]) {
  return ['items', '/items/{id}', params] as const
}

export function getItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.items>[0],
  options?: Parameters<ReturnType<typeof client.items>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getItemsIdQueryKey>
  >({
    queryKey: getItemsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .items(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.items>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.items>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getItemsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutItemsIdMutationKey() {
  return ['items', '/items/{id}', 'PUT'] as const
}

export function getPutItemsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.items>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.items>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.items>['put']>[0]
      options?: Parameters<ReturnType<typeof client.items>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.items(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutItemsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.items>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.items>['put']>[0]
          options?: Parameters<ReturnType<typeof client.items>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutItemsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteItemsIdMutationKey() {
  return ['items', '/items/{id}', 'DELETE'] as const
}

export function getDeleteItemsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.items>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.items>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.items>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.items>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.items(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteItemsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.items>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.items>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.items>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.items>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.items>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteItemsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getKeysQueryKey(options?: Parameters<typeof client.keys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['keys', '/keys', keyArgs] as const
}

export function getKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(options?: Parameters<typeof client.keys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysQueryKey>
  >({
    queryKey: getKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectKeys<
  TData = Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.keys.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.keys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.keys.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostKeysMutationKey() {
  return ['keys', '/keys', 'POST'] as const
}

export function getPostKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.keys.post>[0]
      options?: Parameters<typeof client.keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.keys.post>[0]
          options?: Parameters<typeof client.keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getKeysIdQueryKey(params: Parameters<typeof client.keys>[0]) {
  return ['keys', '/keys/{id}', params] as const
}

export function getKeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.keys>[0],
  options?: Parameters<ReturnType<typeof client.keys>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeysIdQueryKey>
  >({
    queryKey: getKeysIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKeysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.keys>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKeysIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutKeysIdMutationKey() {
  return ['keys', '/keys/{id}', 'PUT'] as const
}

export function getPutKeysIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.keys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutKeysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.keys>['put']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteKeysIdMutationKey() {
  return ['keys', '/keys/{id}', 'DELETE'] as const
}

export function getDeleteKeysIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.keys>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteKeysId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.keys>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteKeysIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getKvpairsQueryKey(options?: Parameters<typeof client.kvpairs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['kvpairs', '/kvpairs', keyArgs] as const
}

export function getKvpairsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.kvpairs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kvpairs.get>>['error'], null>,
>(options?: Parameters<typeof client.kvpairs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.kvpairs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKvpairsQueryKey>
  >({
    queryKey: getKvpairsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.kvpairs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectKvpairs<
  TData = Extract<Awaited<ReturnType<typeof client.kvpairs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.kvpairs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.kvpairs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKvpairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.kvpairs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKvpairsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostKvpairsMutationKey() {
  return ['kvpairs', '/kvpairs', 'POST'] as const
}

export function getPostKvpairsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.kvpairs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.kvpairs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.kvpairs.post>[0]
      options?: Parameters<typeof client.kvpairs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKvpairsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kvpairs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostKvpairs<
  TError = Exclude<Awaited<ReturnType<typeof client.kvpairs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.kvpairs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.kvpairs.post>[0]
          options?: Parameters<typeof client.kvpairs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostKvpairsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getKvpairsIdQueryKey(params: Parameters<typeof client.kvpairs>[0]) {
  return ['kvpairs', '/kvpairs/{id}', params] as const
}

export function getKvpairsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kvpairs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.kvpairs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.kvpairs>[0],
  options?: Parameters<ReturnType<typeof client.kvpairs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.kvpairs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKvpairsIdQueryKey>
  >({
    queryKey: getKvpairsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .kvpairs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectKvpairsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.kvpairs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.kvpairs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.kvpairs>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.kvpairs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getKvpairsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.kvpairs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getKvpairsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutKvpairsIdMutationKey() {
  return ['kvpairs', '/kvpairs/{id}', 'PUT'] as const
}

export function getPutKvpairsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.kvpairs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kvpairs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.kvpairs>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.kvpairs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.kvpairs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKvpairsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kvpairs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutKvpairsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.kvpairs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kvpairs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.kvpairs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.kvpairs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.kvpairs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutKvpairsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteKvpairsIdMutationKey() {
  return ['kvpairs', '/kvpairs/{id}', 'DELETE'] as const
}

export function getDeleteKvpairsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.kvpairs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.kvpairs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.kvpairs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.kvpairs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.kvpairs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKvpairsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.kvpairs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteKvpairsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.kvpairs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.kvpairs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.kvpairs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.kvpairs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.kvpairs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteKvpairsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLocationrulesQueryKey(options?: Parameters<typeof client.locationrules.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['locationrules', '/locationrules', keyArgs] as const
}

export function getLocationrulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locationrules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locationrules.get>>['error'], null>,
>(options?: Parameters<typeof client.locationrules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locationrules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocationrulesQueryKey>
  >({
    queryKey: getLocationrulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locationrules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLocationrules<
  TData = Extract<Awaited<ReturnType<typeof client.locationrules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locationrules.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locationrules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocationrulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locationrules.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationrulesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostLocationrulesMutationKey() {
  return ['locationrules', '/locationrules', 'POST'] as const
}

export function getPostLocationrulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.locationrules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.locationrules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.locationrules.post>[0]
      options?: Parameters<typeof client.locationrules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocationrulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locationrules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLocationrules<
  TError = Exclude<Awaited<ReturnType<typeof client.locationrules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.locationrules.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.locationrules.post>[0]
          options?: Parameters<typeof client.locationrules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLocationrulesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLocationrulesIdQueryKey(params: Parameters<typeof client.locationrules>[0]) {
  return ['locationrules', '/locationrules/{id}', params] as const
}

export function getLocationrulesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locationrules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locationrules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.locationrules>[0],
  options?: Parameters<ReturnType<typeof client.locationrules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locationrules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocationrulesIdQueryKey>
  >({
    queryKey: getLocationrulesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .locationrules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLocationrulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locationrules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locationrules>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.locationrules>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.locationrules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLocationrulesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.locationrules>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationrulesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutLocationrulesIdMutationKey() {
  return ['locationrules', '/locationrules/{id}', 'PUT'] as const
}

export function getPutLocationrulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locationrules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.locationrules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locationrules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.locationrules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.locationrules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLocationrulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locationrules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutLocationrulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locationrules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.locationrules>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.locationrules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.locationrules>['put']>[0]
          options?: Parameters<ReturnType<typeof client.locationrules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLocationrulesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteLocationrulesIdMutationKey() {
  return ['locationrules', '/locationrules/{id}', 'DELETE'] as const
}

export function getDeleteLocationrulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locationrules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.locationrules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locationrules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.locationrules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.locationrules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLocationrulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locationrules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLocationrulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locationrules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.locationrules>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.locationrules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.locationrules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.locationrules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLocationrulesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLocationsQueryKey(options?: Parameters<typeof client.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['locations', '/locations', keyArgs] as const
}

export function getLocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsQueryKey>
  >({
    queryKey: getLocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLocations<
  TData = Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostLocationsMutationKey() {
  return ['locations', '/locations', 'POST'] as const
}

export function getPostLocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.locations.post>[0]
      options?: Parameters<typeof client.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.locations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.locations.post>[0]
          options?: Parameters<typeof client.locations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLocationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getLocationsIdQueryKey(params: Parameters<typeof client.locations>[0]) {
  return ['locations', '/locations/{id}', params] as const
}

export function getLocationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.locations>[0],
  options?: Parameters<ReturnType<typeof client.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsIdQueryKey>
  >({
    queryKey: getLocationsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectLocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.locations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLocationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.locations>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutLocationsIdMutationKey() {
  return ['locations', '/locations/{id}', 'PUT'] as const
}

export function getPutLocationsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.locations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.locations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutLocationsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.locations>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.locations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.locations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.locations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.locations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLocationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteLocationsIdMutationKey() {
  return ['locations', '/locations/{id}', 'DELETE'] as const
}

export function getDeleteLocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.locations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.locations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteLocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.locations>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.locations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.locations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.locations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLocationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPresencesQueryKey(options?: Parameters<typeof client.presences.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['presences', '/presences', keyArgs] as const
}

export function getPresencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.presences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presences.get>>['error'], null>,
>(options?: Parameters<typeof client.presences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.presences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPresencesQueryKey>
  >({
    queryKey: getPresencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.presences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPresences<
  TData = Extract<Awaited<ReturnType<typeof client.presences.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.presences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.presences.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPresencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.presences.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPresencesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPresencesIdQueryKey(params: Parameters<typeof client.presences>[0]) {
  return ['presences', '/presences/{id}', params] as const
}

export function getPresencesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presences>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.presences>[0],
  options?: Parameters<ReturnType<typeof client.presences>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.presences>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPresencesIdQueryKey>
  >({
    queryKey: getPresencesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .presences(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectPresencesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.presences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.presences>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.presences>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.presences>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPresencesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.presences>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPresencesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getServicesQueryKey(options?: Parameters<typeof client.services.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['services', '/services', keyArgs] as const
}

export function getServicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options?: Parameters<typeof client.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicesQueryKey>
  >({
    queryKey: getServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectServices<
  TData = Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.services.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getServicesIdQueryKey(params: Parameters<typeof client.services>[0]) {
  return ['services', '/services/{id}', params] as const
}

export function getServicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.services>[0],
  options?: Parameters<ReturnType<typeof client.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServicesIdQueryKey>
  >({
    queryKey: getServicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectServicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.services>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutServicesIdMutationKey() {
  return ['services', '/services/{id}', 'PUT'] as const
}

export function getPutServicesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.services>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.services>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.services>['put']>[0]
      options?: Parameters<ReturnType<typeof client.services>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutServicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.services(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutServicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.services>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.services>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.services>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.services>['put']>[0]
          options?: Parameters<ReturnType<typeof client.services>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutServicesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSetsItemlistsQueryKey(
  options?: Parameters<typeof client.sets.itemlists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sets', '/sets/itemlists', keyArgs] as const
}

export function getSetsItemlistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sets.itemlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.itemlists.get>>['error'], null>,
>(options?: Parameters<typeof client.sets.itemlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sets.itemlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetsItemlistsQueryKey>
  >({
    queryKey: getSetsItemlistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sets.itemlists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSetsItemlists<
  TData = Extract<Awaited<ReturnType<typeof client.sets.itemlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.itemlists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sets.itemlists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetsItemlistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sets.itemlists.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetsItemlistsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostSetsItemlistsMutationKey() {
  return ['sets', '/sets/itemlists', 'POST'] as const
}

export function getPostSetsItemlistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sets.itemlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sets.itemlists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sets.itemlists.post>[0]
      options?: Parameters<typeof client.sets.itemlists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetsItemlistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.itemlists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSetsItemlists<
  TError = Exclude<Awaited<ReturnType<typeof client.sets.itemlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sets.itemlists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sets.itemlists.post>[0]
          options?: Parameters<typeof client.sets.itemlists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetsItemlistsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSetsItemlistsIdQueryKey(params: Parameters<typeof client.sets.itemlists>[0]) {
  return ['sets', '/sets/itemlists/{id}', params] as const
}

export function getSetsItemlistsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sets.itemlists>[0],
  options?: Parameters<ReturnType<typeof client.sets.itemlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSetsItemlistsIdQueryKey>
  >({
    queryKey: getSetsItemlistsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sets
        .itemlists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSetsItemlistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sets.itemlists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSetsItemlistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sets.itemlists>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetsItemlistsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutSetsItemlistsIdMutationKey() {
  return ['sets', '/sets/itemlists/{id}', 'PUT'] as const
}

export function getPutSetsItemlistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sets.itemlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sets.itemlists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sets.itemlists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetsItemlistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.itemlists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSetsItemlistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sets.itemlists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sets.itemlists>['put']>[0]
          options?: Parameters<ReturnType<typeof client.sets.itemlists>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSetsItemlistsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteSetsItemlistsIdMutationKey() {
  return ['sets', '/sets/itemlists/{id}', 'DELETE'] as const
}

export function getDeleteSetsItemlistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sets.itemlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sets.itemlists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sets.itemlists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetsItemlistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.itemlists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSetsItemlistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sets.itemlists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sets.itemlists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sets.itemlists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSetsItemlistsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSetsItemlistsIdIdsQueryKey(params: Parameters<typeof client.sets.itemlists>[0]) {
  return ['sets', '/sets/itemlists/{id}/ids', params] as const
}

export function getSetsItemlistsIdIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sets.itemlists>[0],
  options?: Parameters<ReturnType<typeof client.sets.itemlists>['ids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSetsItemlistsIdIdsQueryKey>
  >({
    queryKey: getSetsItemlistsIdIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sets
        .itemlists(params)
        .ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSetsItemlistsIdIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sets.itemlists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSetsItemlistsIdIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sets.itemlists>['ids']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSetsItemlistsIdIdsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostSetsItemlistsIdIdsMutationKey() {
  return ['sets', '/sets/itemlists/{id}/ids', 'POST'] as const
}

export function getPostSetsItemlistsIdIdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sets.itemlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sets.itemlists>['ids']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sets.itemlists>['ids']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetsItemlistsIdIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.itemlists(params).ids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSetsItemlistsIdIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sets.itemlists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sets.itemlists>['ids']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sets.itemlists>['ids']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetsItemlistsIdIdsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteSetsItemlistsIdIdsItemIdMutationKey() {
  return ['sets', '/sets/itemlists/{id}/ids/{itemId}', 'DELETE'] as const
}

export function getDeleteSetsItemlistsIdIdsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sets.itemlists>[0],
  params2: Parameters<ReturnType<typeof client.sets.itemlists>['ids']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetsItemlistsIdIdsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.itemlists(params).ids(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSetsItemlistsIdIdsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sets.itemlists>[0],
  params2: () => Parameters<ReturnType<typeof client.sets.itemlists>['ids']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sets.itemlists>['ids']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sets.itemlists>['ids']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sets.itemlists>['ids']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSetsItemlistsIdIdsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSetsSpotlistsQueryKey(
  options?: Parameters<typeof client.sets.spotlists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sets', '/sets/spotlists', keyArgs] as const
}

export function getSetsSpotlistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sets.spotlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.spotlists.get>>['error'], null>,
>(options?: Parameters<typeof client.sets.spotlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sets.spotlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetsSpotlistsQueryKey>
  >({
    queryKey: getSetsSpotlistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sets.spotlists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSetsSpotlists<
  TData = Extract<Awaited<ReturnType<typeof client.sets.spotlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sets.spotlists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.sets.spotlists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSetsSpotlistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sets.spotlists.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetsSpotlistsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostSetsSpotlistsMutationKey() {
  return ['sets', '/sets/spotlists', 'POST'] as const
}

export function getPostSetsSpotlistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sets.spotlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sets.spotlists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sets.spotlists.post>[0]
      options?: Parameters<typeof client.sets.spotlists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetsSpotlistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.spotlists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSetsSpotlists<
  TError = Exclude<Awaited<ReturnType<typeof client.sets.spotlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sets.spotlists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sets.spotlists.post>[0]
          options?: Parameters<typeof client.sets.spotlists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetsSpotlistsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSetsSpotlistsIdQueryKey(params: Parameters<typeof client.sets.spotlists>[0]) {
  return ['sets', '/sets/spotlists/{id}', params] as const
}

export function getSetsSpotlistsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sets.spotlists>[0],
  options?: Parameters<ReturnType<typeof client.sets.spotlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSetsSpotlistsIdQueryKey>
  >({
    queryKey: getSetsSpotlistsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sets
        .spotlists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSetsSpotlistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sets.spotlists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSetsSpotlistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sets.spotlists>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSetsSpotlistsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutSetsSpotlistsIdMutationKey() {
  return ['sets', '/sets/spotlists/{id}', 'PUT'] as const
}

export function getPutSetsSpotlistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sets.spotlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sets.spotlists>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sets.spotlists>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSetsSpotlistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.spotlists(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSetsSpotlistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sets.spotlists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sets.spotlists>['put']>[0]
          options?: Parameters<ReturnType<typeof client.sets.spotlists>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSetsSpotlistsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteSetsSpotlistsIdMutationKey() {
  return ['sets', '/sets/spotlists/{id}', 'DELETE'] as const
}

export function getDeleteSetsSpotlistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sets.spotlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sets.spotlists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sets.spotlists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetsSpotlistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.spotlists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSetsSpotlistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sets.spotlists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sets.spotlists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sets.spotlists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSetsSpotlistsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSetsSpotlistsIdIdsQueryKey(params: Parameters<typeof client.sets.spotlists>[0]) {
  return ['sets', '/sets/spotlists/{id}/ids', params] as const
}

export function getSetsSpotlistsIdIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sets.spotlists>[0],
  options?: Parameters<ReturnType<typeof client.sets.spotlists>['ids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSetsSpotlistsIdIdsQueryKey>
  >({
    queryKey: getSetsSpotlistsIdIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sets
        .spotlists(params)
        .ids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSetsSpotlistsIdIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sets.spotlists>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSetsSpotlistsIdIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sets.spotlists>['ids']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSetsSpotlistsIdIdsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostSetsSpotlistsIdIdsMutationKey() {
  return ['sets', '/sets/spotlists/{id}/ids', 'POST'] as const
}

export function getPostSetsSpotlistsIdIdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sets.spotlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sets.spotlists>['ids']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sets.spotlists>['ids']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetsSpotlistsIdIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.spotlists(params).ids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSetsSpotlistsIdIds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sets.spotlists>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sets.spotlists>['ids']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sets.spotlists>['ids']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSetsSpotlistsIdIdsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteSetsSpotlistsIdIdsItemIdMutationKey() {
  return ['sets', '/sets/spotlists/{id}/ids/{itemId}', 'DELETE'] as const
}

export function getDeleteSetsSpotlistsIdIdsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sets.spotlists>[0],
  params2: Parameters<ReturnType<typeof client.sets.spotlists>['ids']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSetsSpotlistsIdIdsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sets.spotlists(params).ids(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSetsSpotlistsIdIdsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sets.spotlists>[0],
  params2: () => Parameters<ReturnType<typeof client.sets.spotlists>['ids']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.sets.spotlists>['ids']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.sets.spotlists>['ids']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.sets.spotlists>['ids']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSetsSpotlistsIdIdsItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpotsQueryKey(options?: Parameters<typeof client.spots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spots', '/spots', keyArgs] as const
}

export function getSpotsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spots.get>>['error'], null>,
>(options?: Parameters<typeof client.spots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpotsQueryKey>
  >({
    queryKey: getSpotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpots<
  TData = Extract<Awaited<ReturnType<typeof client.spots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spots.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spots.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spots.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpotsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getSpotsIdQueryKey(params: Parameters<typeof client.spots>[0]) {
  return ['spots', '/spots/{id}', params] as const
}

export function getSpotsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spots>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.spots>[0],
  options?: Parameters<ReturnType<typeof client.spots>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.spots>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpotsIdQueryKey>
  >({
    queryKey: getSpotsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spots>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.spots>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spots>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpotsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutSpotsIdMutationKey() {
  return ['spots', '/spots/{id}', 'PUT'] as const
}

export function getPutSpotsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spots>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spots>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.spots>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spots>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spots>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spots(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpotsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spots>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spots>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spots>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spots>['put']>[0]
          options?: Parameters<ReturnType<typeof client.spots>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpotsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpotsIdSetsQueryKey(params: Parameters<typeof client.spots>[0]) {
  return ['spots', '/spots/{id}/sets', params] as const
}

export function getSpotsIdSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spots>[0],
  options?: Parameters<ReturnType<typeof client.spots>['sets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpotsIdSetsQueryKey>
  >({
    queryKey: getSpotsIdSetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spots(params)
        .sets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpotsIdSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spots>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpotsIdSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spots>['sets']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpotsIdSetsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostSpotsIdSetsMutationKey() {
  return ['spots', '/spots/{id}/sets', 'POST'] as const
}

export function getPostSpotsIdSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spots>['sets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.spots>['sets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpotsIdSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spots(params).sets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpotsIdSets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spots>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spots>['sets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spots>['sets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.spots>['sets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpotsIdSetsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpotsIdSetsSetIdQueryKey(
  params: Parameters<typeof client.spots>[0],
  params2: Parameters<ReturnType<typeof client.spots>['sets']>[0],
) {
  return ['spots', '/spots/{id}/sets/{setId}', params, params2] as const
}

export function getSpotsIdSetsSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spots>[0],
  params2: Parameters<ReturnType<typeof client.spots>['sets']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spots>['sets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpotsIdSetsSetIdQueryKey>
  >({
    queryKey: getSpotsIdSetsSetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spots(params)
        .sets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpotsIdSetsSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spots>[0],
  params2: () => Parameters<ReturnType<typeof client.spots>['sets']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpotsIdSetsSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spots>['sets']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpotsIdSetsSetIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getPutSpotsIdSetsSetIdMutationKey() {
  return ['spots', '/spots/{id}/sets/{setId}', 'PUT'] as const
}

export function getPutSpotsIdSetsSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.spots>[0],
  params2: Parameters<ReturnType<typeof client.spots>['sets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.spots>['sets']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.spots>['sets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpotsIdSetsSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spots(params).sets(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpotsIdSetsSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spots>[0],
  params2: () => Parameters<ReturnType<typeof client.spots>['sets']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.spots>['sets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.spots>['sets']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.spots>['sets']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpotsIdSetsSetIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpotsetsQueryKey() {
  return ['spotsets', '/spotsets'] as const
}

export function getSpotsetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spotsets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spotsets.get>>['error'], null>,
>(options?: Parameters<typeof client.spotsets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spotsets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpotsetsQueryKey>
  >({
    queryKey: getSpotsetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spotsets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSpotsets<
  TData = Extract<Awaited<ReturnType<typeof client.spotsets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spotsets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.spotsets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpotsetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spotsets.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpotsetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostSpotsetsMutationKey() {
  return ['spotsets', '/spotsets', 'POST'] as const
}

export function getPostSpotsetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.spotsets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.spotsets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.spotsets.post>[0]
      options?: Parameters<typeof client.spotsets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpotsetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spotsets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSpotsets<
  TError = Exclude<Awaited<ReturnType<typeof client.spotsets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.spotsets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.spotsets.post>[0]
          options?: Parameters<typeof client.spotsets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpotsetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSpotsetsIdQueryKey(params: Parameters<typeof client.spotsets>[0]) {
  return ['spotsets', '/spotsets/{id}', params] as const
}

export function getSpotsetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spotsets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spotsets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.spotsets>[0],
  options?: Parameters<ReturnType<typeof client.spotsets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spotsets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpotsetsIdQueryKey>
  >({
    queryKey: getSpotsetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spotsets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSpotsetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spotsets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spotsets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.spotsets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spotsets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpotsetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spotsets>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpotsetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutSpotsetsIdMutationKey() {
  return ['spotsets', '/spotsets/{id}', 'PUT'] as const
}

export function getPutSpotsetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spotsets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spotsets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spotsets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.spotsets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.spotsets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSpotsetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.spotsets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSpotsetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spotsets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spotsets>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.spotsets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.spotsets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.spotsets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSpotsetsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSubscriptionsQueryKey(options?: Parameters<typeof client.subscriptions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions', keyArgs] as const
}

export function getSubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsQueryKey>
  >({
    queryKey: getSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSubscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.subscriptions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostSubscriptionsMutationKey() {
  return ['subscriptions', '/subscriptions', 'POST'] as const
}

export function getPostSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subscriptions.post>[0]
      options?: Parameters<typeof client.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.subscriptions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.subscriptions.post>[0]
          options?: Parameters<typeof client.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSubscriptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSubscriptionsIdQueryKey(params: Parameters<typeof client.subscriptions>[0]) {
  return ['subscriptions', '/subscriptions/{id}', params] as const
}

export function getSubscriptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsIdQueryKey>
  >({
    queryKey: getSubscriptionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSubscriptionsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutSubscriptionsIdMutationKey() {
  return ['subscriptions', '/subscriptions/{id}', 'PUT'] as const
}

export function getPutSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.subscriptions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSubscriptionsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteSubscriptionsIdMutationKey() {
  return ['subscriptions', '/subscriptions/{id}', 'DELETE'] as const
}

export function getDeleteSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.subscriptions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSubscriptionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSubscriptionsIdEventsQueryKey(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['subscriptions', '/subscriptions/{id}/events', params, keyArgs] as const
}

export function getSubscriptionsIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.subscriptions>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.subscriptions>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSubscriptionsIdEventsQueryKey>
  >({
    queryKey: getSubscriptionsIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .subscriptions(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectSubscriptionsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.subscriptions>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSubscriptionsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.subscriptions>['events']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSubscriptionsIdEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getUsersIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function getUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutUsersIdMutationKey() {
  return ['users', '/users/{id}', 'PUT'] as const
}

export function getPutUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteUsersIdMutationKey() {
  return ['users', '/users/{id}', 'DELETE'] as const
}

export function getDeleteUsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
