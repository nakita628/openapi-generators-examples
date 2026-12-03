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

export function usePostV1Presentations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.presentations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.presentations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.presentations.post>[0]
            options?: Parameters<typeof client.v1.presentations.post>[1]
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
  const mutationDefaults = getPostV1PresentationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PresentationsPresentationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
) {
  return ['v1', '/v1/presentations/{presentationId}', toValue(params)] as const
}

export function getV1PresentationsPresentationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PresentationsPresentationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .presentations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PresentationsPresentationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PresentationsPresentationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PresentationsPresentationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .presentations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PresentationsPresentationIdPagesPageObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0]>,
) {
  return [
    'v1',
    '/v1/presentations/{presentationId}/pages/{pageObjectId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1PresentationsPresentationIdPagesPageObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1PresentationsPresentationIdPagesPageObjectIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .presentations(toValue(params))
        .pages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PresentationsPresentationIdPagesPageObjectId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PresentationsPresentationIdPagesPageObjectIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .presentations(toValue(params))
          .pages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/presentations/{presentationId}/pages/{pageObjectId}/thumbnail',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .presentations(toValue(params))
        .pages(toValue(params2))
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PresentationsPresentationIdPagesPageObjectIdThumbnail<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.presentations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .presentations(toValue(params))
          .pages(toValue(params2))
          .thumbnail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
