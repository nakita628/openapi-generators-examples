import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1PresentationsMutationKey() {
  return ['v1', '/v1/presentations', 'POST'] as const
}

export function getPostV1PresentationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.presentations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.presentations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.presentations.post>[0]
      options?: Parameters<typeof client.v1.presentations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PresentationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.presentations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Presentations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.presentations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.presentations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.presentations.post>[0]
          options?: Parameters<typeof client.v1.presentations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PresentationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PresentationsPresentationIdQueryKey(
  params: Parameters<typeof client.v1.presentations>[0],
) {
  return ['v1', '/v1/presentations/{presentationId}', params] as const
}

export function getV1PresentationsPresentationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PresentationsPresentationIdQueryKey>
  >({
    queryKey: getV1PresentationsPresentationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .presentations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PresentationsPresentationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.presentations>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PresentationsPresentationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1PresentationsPresentationIdPagesPageObjectIdQueryKey(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
) {
  return ['v1', '/v1/presentations/{presentationId}/pages/{pageObjectId}', params, params2] as const
}

export function getV1PresentationsPresentationIdPagesPageObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdQueryKey>
  >({
    queryKey: getV1PresentationsPresentationIdPagesPageObjectIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .presentations(params)
        .pages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PresentationsPresentationIdPagesPageObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.presentations>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PresentationsPresentationIdPagesPageObjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/presentations/{presentationId}/pages/{pageObjectId}/thumbnail',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey>
  >({
    queryKey: getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .presentations(params)
        .pages(params2)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PresentationsPresentationIdPagesPageObjectIdThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.presentations>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}
