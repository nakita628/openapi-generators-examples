import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAssociationsKey() {
  return ['associations'] as const
}

export function getCodereviewsKey() {
  return ['codereviews'] as const
}

export function getCodereviewsTypeKey() {
  return ['codereviews#Type'] as const
}

export function getFeedbackKey() {
  return ['feedback'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getAssociationsQueryKey(options?: Parameters<typeof client.associations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations', keyArgs] as const
}

export function getAssociationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associations.get>>['error'], null>,
>(options?: Parameters<typeof client.associations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsQueryKey>
  >({
    queryKey: getAssociationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.associations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssociations<
  TData = Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.associations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssociationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssociations<
  TData = Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.associations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssociationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssociationsMutationKey() {
  return ['associations', '/associations', 'POST'] as const
}

export function getPostAssociationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.associations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.associations.post>[0]
      options?: Parameters<typeof client.associations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.associations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.associations.post>[0]
          options?: Parameters<typeof client.associations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssociationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCodereviewsMutationKey() {
  return ['codereviews', '/codereviews', 'POST'] as const
}

export function getPostCodereviewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.codereviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.codereviews.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.codereviews.post>[0]
      options?: Parameters<typeof client.codereviews.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCodereviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.codereviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCodereviews<
  TError = Exclude<Awaited<ReturnType<typeof client.codereviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.codereviews.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.codereviews.post>[0]
          options?: Parameters<typeof client.codereviews.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCodereviewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCodereviewsCodeReviewArnQueryKey(
  params: Parameters<typeof client.codereviews>[0],
) {
  return ['codereviews', '/codereviews/{CodeReviewArn}', params] as const
}

export function getCodereviewsCodeReviewArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.codereviews>[0],
  options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCodereviewsCodeReviewArnQueryKey>
  >({
    queryKey: getCodereviewsCodeReviewArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .codereviews(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCodereviewsCodeReviewArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.codereviews>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodereviewsCodeReviewArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCodereviewsCodeReviewArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCodereviewsCodeReviewArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.codereviews>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodereviewsCodeReviewArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCodereviewsCodeReviewArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssociationsAssociationArnQueryKey(
  params: Parameters<typeof client.associations>[0],
) {
  return ['associations', '/associations/{AssociationArn}', params] as const
}

export function getAssociationsAssociationArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations>[0],
  options?: Parameters<ReturnType<typeof client.associations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsAssociationArnQueryKey>
  >({
    queryKey: getAssociationsAssociationArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .associations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssociationsAssociationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsAssociationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssociationsAssociationArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssociationsAssociationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsAssociationArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssociationsAssociationArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAssociationsAssociationArnMutationKey() {
  return ['associations', '/associations/{AssociationArn}', 'DELETE'] as const
}

export function getDeleteAssociationsAssociationArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.associations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.associations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.associations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.associations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssociationsAssociationArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssociationsAssociationArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.associations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.associations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.associations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.associations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAssociationsAssociationArnMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCodereviewsTypeQueryKey(
  options: Parameters<(typeof client)['codereviews#Type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['codereviews#Type', '/codereviews#Type', keyArgs] as const
}

export function getCodereviewsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['codereviews#Type']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCodereviewsTypeQueryKey>
  >({
    queryKey: getCodereviewsTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['codereviews#Type'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCodereviewsType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodereviewsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['codereviews#Type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCodereviewsTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCodereviewsType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodereviewsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['codereviews#Type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCodereviewsTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFeedbackCodeReviewArnRecommendationFeedbackQueryKey(
  params: Parameters<typeof client.feedback>[0],
  options?: Parameters<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['feedback', '/feedback/{CodeReviewArn}/RecommendationFeedback', params, keyArgs] as const
}

export function getFeedbackCodeReviewArnRecommendationFeedbackQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.feedback>[0],
  options?: Parameters<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFeedbackCodeReviewArnRecommendationFeedbackQueryKey>
  >({
    queryKey: getFeedbackCodeReviewArnRecommendationFeedbackQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .feedback(params)
        .RecommendationFeedback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFeedbackCodeReviewArnRecommendationFeedback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.feedback>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedbackCodeReviewArnRecommendationFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFeedbackCodeReviewArnRecommendationFeedbackQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFeedbackCodeReviewArnRecommendationFeedback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.feedback>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFeedbackCodeReviewArnRecommendationFeedbackQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFeedbackCodeReviewArnRecommendationFeedbackQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCodereviewsCodeReviewArnRecommendationsQueryKey(
  params: Parameters<typeof client.codereviews>[0],
  options?: Parameters<ReturnType<typeof client.codereviews>['Recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['codereviews', '/codereviews/{CodeReviewArn}/Recommendations', params, keyArgs] as const
}

export function getCodereviewsCodeReviewArnRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.codereviews>[0],
  options?: Parameters<ReturnType<typeof client.codereviews>['Recommendations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCodereviewsCodeReviewArnRecommendationsQueryKey>
  >({
    queryKey: getCodereviewsCodeReviewArnRecommendationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .codereviews(params)
        .Recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCodereviewsCodeReviewArnRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.codereviews>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodereviewsCodeReviewArnRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.codereviews>['Recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCodereviewsCodeReviewArnRecommendationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCodereviewsCodeReviewArnRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.codereviews>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCodereviewsCodeReviewArnRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.codereviews>['Recommendations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCodereviewsCodeReviewArnRecommendationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutFeedbackMutationKey() {
  return ['feedback', '/feedback', 'PUT'] as const
}

export function getPutFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.feedback.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.feedback.put>[0]
      options?: Parameters<typeof client.feedback.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.feedback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.feedback.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.feedback.put>[0]
          options?: Parameters<typeof client.feedback.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
