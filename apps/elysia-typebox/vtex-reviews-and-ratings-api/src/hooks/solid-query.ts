import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getRatingProductIdQueryKey(params: Parameters<typeof client.rating>[0]) {
  return ['rating', '/rating/{productId}', params] as const
}

export function getRatingProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rating>[0],
  options: Parameters<ReturnType<typeof client.rating>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRatingProductIdQueryKey>
  >({
    queryKey: getRatingProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rating(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRatingProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.rating>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rating>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRatingProductIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.rating>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRatingProductIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostReview<
  TError = Exclude<Awaited<ReturnType<typeof client.review.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.review.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.review.post>[0]
            options: Parameters<typeof client.review.post>[1]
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
    const mutationDefaults = getPostReviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReviewReviewIdQueryKey(params: Parameters<typeof client.review>[0]) {
  return ['review', '/review/{reviewId}', params] as const
}

export function getReviewReviewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.review>[0],
  options: Parameters<ReturnType<typeof client.review>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.review>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewReviewIdQueryKey>
  >({
    queryKey: getReviewReviewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .review(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReviewReviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.review>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.review>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReviewReviewIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.review>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReviewReviewIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteReviewReviewIdMutationKey() {
  return ['review', '/review/{reviewId}', 'DELETE'] as const
}

export function getDeleteReviewReviewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.review>[0]) {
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
      const { data, error } = await client.review(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteReviewReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.review>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteReviewReviewIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchReviewReviewIdMutationKey() {
  return ['review', '/review/{reviewId}', 'PATCH'] as const
}

export function getPatchReviewReviewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.review>[0]) {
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
      const { data, error } = await client.review(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchReviewReviewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.review>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.review>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchReviewReviewIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReviewsQueryKey(options: Parameters<typeof client.reviews.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reviews', '/reviews', keyArgs] as const
}

export function getReviewsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(options: Parameters<typeof client.reviews.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReviewsQueryKey>
  >({
    queryKey: getReviewsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reviews.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReviews<
  TData = Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReviewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.reviews.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReviewsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostReviews<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reviews.post>[0]
            options: Parameters<typeof client.reviews.post>[1]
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
    const mutationDefaults = getPostReviewsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteReviews<
  TError = Exclude<Awaited<ReturnType<typeof client.reviews.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reviews.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reviews.delete>[0]
            options: Parameters<typeof client.reviews.delete>[1]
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
    const mutationDefaults = getDeleteReviewsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
