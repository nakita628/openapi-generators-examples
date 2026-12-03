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

export function getAssociationsQueryOptions(
  options?: Parameters<typeof client.associations.get>[0],
) {
  return {
    queryKey: getAssociationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssociations<
  TData = Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.associations.get>>, { error: null }>['data'],
          ReturnType<typeof getAssociationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.associations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssociationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.associations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.associations.post>[0]
            options?: Parameters<typeof client.associations.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.codereviews.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.codereviews.post>[0]
            options?: Parameters<typeof client.codereviews.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
) {
  return ['codereviews', '/codereviews/{CodeReviewArn}', toValue(params)] as const
}

export function getCodereviewsCodeReviewArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
  options?: Parameters<ReturnType<typeof client.codereviews>['get']>[0],
) {
  return {
    queryKey: computed(() => getCodereviewsCodeReviewArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .codereviews(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCodereviewsCodeReviewArnQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCodereviewsCodeReviewArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .codereviews(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationsAssociationArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.associations>[0]>,
) {
  return ['associations', '/associations/{AssociationArn}', toValue(params)] as const
}

export function getAssociationsAssociationArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.associations>[0]>,
  options?: Parameters<ReturnType<typeof client.associations>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationsAssociationArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .associations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.associations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsAssociationArnQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAssociationsAssociationArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .associations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.associations>[0]>) {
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
      const { data, error } = await client.associations(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.associations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCodereviewsTypeQueryOptions(
  options: Parameters<(typeof client)['codereviews#Type']['get']>[0],
) {
  return {
    queryKey: getCodereviewsTypeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['codereviews#Type'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['codereviews#Type']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCodereviewsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['codereviews#Type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCodereviewsTypeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['codereviews#Type'].get({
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

export function getFeedbackCodeReviewArnRecommendationFeedbackQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.feedback>[0]>,
  options?: Parameters<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'feedback',
    '/feedback/{CodeReviewArn}/RecommendationFeedback',
    toValue(params),
    keyArgs,
  ] as const
}

export function getFeedbackCodeReviewArnRecommendationFeedbackQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.feedback>[0]>,
  options?: Parameters<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getFeedbackCodeReviewArnRecommendationFeedbackQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .feedback(toValue(params))
        .RecommendationFeedback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.feedback>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.feedback>['RecommendationFeedback']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFeedbackCodeReviewArnRecommendationFeedbackQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFeedbackCodeReviewArnRecommendationFeedbackQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .feedback(toValue(params))
          .RecommendationFeedback.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCodereviewsCodeReviewArnRecommendationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
  options?: Parameters<ReturnType<typeof client.codereviews>['Recommendations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'codereviews',
    '/codereviews/{CodeReviewArn}/Recommendations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCodereviewsCodeReviewArnRecommendationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
  options?: Parameters<ReturnType<typeof client.codereviews>['Recommendations']['get']>[0],
) {
  return {
    queryKey: computed(() => getCodereviewsCodeReviewArnRecommendationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .codereviews(toValue(params))
        .Recommendations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.codereviews>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.codereviews>['Recommendations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCodereviewsCodeReviewArnRecommendationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCodereviewsCodeReviewArnRecommendationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .codereviews(toValue(params))
          .Recommendations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.feedback.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.feedback.put>[0]
            options?: Parameters<typeof client.feedback.put>[1]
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
