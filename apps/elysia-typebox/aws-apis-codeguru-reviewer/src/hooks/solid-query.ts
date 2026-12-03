import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAssociations<
  TData = Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.associations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssociationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.associations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.associations.post>[0]
            options?: Parameters<typeof client.associations.post>[1]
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
    const mutationDefaults = getPostAssociationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostCodereviews<
  TError = Exclude<Awaited<ReturnType<typeof client.codereviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.codereviews.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.codereviews.post>[0]
            options?: Parameters<typeof client.codereviews.post>[1]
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
    const mutationDefaults = getPostCodereviewsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCodereviewsCodeReviewArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.codereviews>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCodereviewsCodeReviewArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCodereviewsCodeReviewArnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAssociationsAssociationArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.associations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssociationsAssociationArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAssociationsAssociationArnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteAssociationsAssociationArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.associations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAssociationsAssociationArnMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCodereviewsType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCodereviewsTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['codereviews#Type']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCodereviewsTypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFeedbackCodeReviewArnRecommendationFeedback<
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
  params: () => Parameters<typeof client.feedback>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFeedbackCodeReviewArnRecommendationFeedbackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getFeedbackCodeReviewArnRecommendationFeedbackQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCodereviewsCodeReviewArnRecommendations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.codereviews>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCodereviewsCodeReviewArnRecommendationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.codereviews>['Recommendations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCodereviewsCodeReviewArnRecommendationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.feedback.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.feedback.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.feedback.put>[0]
            options?: Parameters<typeof client.feedback.put>[1]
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
    const mutationDefaults = getPutFeedbackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
