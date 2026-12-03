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

export function getRatingKey() {
  return ['rating'] as const
}

export function getReviewKey() {
  return ['review'] as const
}

export function getReviewsKey() {
  return ['reviews'] as const
}

export function getRatingProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rating>[0]>,
) {
  return ['rating', '/rating/{productId}', toValue(params)] as const
}

export function getRatingProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rating>[0]>,
  options: Parameters<ReturnType<typeof client.rating>['get']>[0],
) {
  return {
    queryKey: computed(() => getRatingProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .rating(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRatingProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rating>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRatingProductIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.rating>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRatingProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .rating(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostReviewMutationKey() {
  return ['review', '/review', 'POST'] as const
}

export function getPostReviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.review.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.review.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.review.post>[0]
      options: Parameters<typeof client.review.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.review.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReview<
  TError = Exclude<Awaited<ReturnType<typeof client.review.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.review.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.review.post>[0]
            options: Parameters<typeof client.review.post>[1]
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
  const mutationDefaults = getPostReviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReviewReviewIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
) {
  return ['review', '/review/{reviewId}', toValue(params)] as const
}

export function getReviewReviewIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options: Parameters<ReturnType<typeof client.review>['get']>[0],
) {
  return {
    queryKey: computed(() => getReviewReviewIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .review(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReviewReviewIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.review>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReviewReviewIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .review(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteReviewReviewIdMutationKey() {
  return ['review', '/review/{reviewId}', 'DELETE'] as const
}

export function getDeleteReviewReviewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.review>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.review>['delete']>[0]
      options: Parameters<ReturnType<typeof client.review>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReviewReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.review(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReviewReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.review>['delete']>[0]
            options: Parameters<ReturnType<typeof client.review>['delete']>[1]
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
  const mutationDefaults = getDeleteReviewReviewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchReviewReviewIdMutationKey() {
  return ['review', '/review/{reviewId}', 'PATCH'] as const
}

export function getPatchReviewReviewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.review>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.review>['patch']>[0]
      options: Parameters<ReturnType<typeof client.review>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchReviewReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.review(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchReviewReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.review>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.review>['patch']>[0]
            options: Parameters<ReturnType<typeof client.review>['patch']>[1]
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
  const mutationDefaults = getPatchReviewReviewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReviewsQueryKey(options: Parameters<typeof client.reviews.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews', keyArgs] as const
}

export function getReviewsQueryOptions(options: Parameters<typeof client.reviews.get>[0]) {
  return {
    queryKey: getReviewsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reviews.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReviews<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
          ReturnType<typeof getReviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reviews.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReviewsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reviews.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostReviewsMutationKey() {
  return ['reviews', '/reviews', 'POST'] as const
}

export function getPostReviewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reviews.post>[0]
      options: Parameters<typeof client.reviews.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReviews<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reviews.post>[0]
            options: Parameters<typeof client.reviews.post>[1]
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
  const mutationDefaults = getPostReviewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteReviewsMutationKey() {
  return ['reviews', '/reviews', 'DELETE'] as const
}

export function getDeleteReviewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reviews.delete>[0]
      options: Parameters<typeof client.reviews.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reviews.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReviews<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reviews.delete>[0]
            options: Parameters<typeof client.reviews.delete>[1]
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
  const mutationDefaults = getDeleteReviewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
