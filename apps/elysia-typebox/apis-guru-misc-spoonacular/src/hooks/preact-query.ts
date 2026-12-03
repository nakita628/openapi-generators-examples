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

export function getFoodKey() {
  return ['food'] as const
}

export function getMealplannerKey() {
  return ['mealplanner'] as const
}

export function getRecipesKey() {
  return ['recipes'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getFoodConverseQueryKey(options: Parameters<typeof client.food.converse.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/converse', keyArgs] as const
}

export function getFoodConverseQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.converse.get>>['error'], null>,
>(options: Parameters<typeof client.food.converse.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodConverseQueryKey>
  >({
    queryKey: getFoodConverseQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.converse.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodConverse<
  TData = Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.converse.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodConverseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.converse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodConverseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodConverse<
  TData = Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.converse.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodConverseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.converse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodConverseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodConverseSuggestQueryKey(
  options: Parameters<typeof client.food.converse.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/converse/suggest', keyArgs] as const
}

export function getFoodConverseSuggestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.converse.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.converse.suggest.get>>['error'], null>,
>(options: Parameters<typeof client.food.converse.suggest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.converse.suggest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodConverseSuggestQueryKey>
  >({
    queryKey: getFoodConverseSuggestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.converse.suggest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodConverseSuggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.converse.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.converse.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.converse.suggest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodConverseSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.converse.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodConverseSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodConverseSuggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.converse.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.converse.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.converse.suggest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodConverseSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.converse.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodConverseSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodCustomFoodsSearchQueryKey(
  options: Parameters<typeof client.food.customFoods.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/customFoods/search', keyArgs] as const
}

export function getFoodCustomFoodsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.customFoods.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.customFoods.search.get>>['error'], null>,
>(options: Parameters<typeof client.food.customFoods.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.customFoods.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodCustomFoodsSearchQueryKey>
  >({
    queryKey: getFoodCustomFoodsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.customFoods.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodCustomFoodsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.customFoods.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.customFoods.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.customFoods.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodCustomFoodsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.customFoods.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodCustomFoodsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodCustomFoodsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.customFoods.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.customFoods.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.customFoods.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodCustomFoodsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.customFoods.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodCustomFoodsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFoodDetectMutationKey() {
  return ['food', '/food/detect', 'POST'] as const
}

export function getPostFoodDetectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.food.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.food.detect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.food.detect.post>[0]
      options?: Parameters<typeof client.food.detect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoodDetectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.food.detect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFoodDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.food.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.food.detect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.food.detect.post>[0]
          options?: Parameters<typeof client.food.detect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoodDetectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoodImagesAnalyzeQueryKey(
  options: Parameters<typeof client.food.images.analyze.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/images/analyze', keyArgs] as const
}

export function getFoodImagesAnalyzeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.images.analyze.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.images.analyze.get>>['error'], null>,
>(options: Parameters<typeof client.food.images.analyze.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.images.analyze.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodImagesAnalyzeQueryKey>
  >({
    queryKey: getFoodImagesAnalyzeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.images.analyze.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodImagesAnalyze<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.images.analyze.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.images.analyze.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.images.analyze.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodImagesAnalyzeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.images.analyze.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodImagesAnalyzeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodImagesAnalyze<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.images.analyze.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.images.analyze.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.images.analyze.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodImagesAnalyzeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.images.analyze.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodImagesAnalyzeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodImagesClassifyQueryKey(
  options: Parameters<typeof client.food.images.classify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/images/classify', keyArgs] as const
}

export function getFoodImagesClassifyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.images.classify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.images.classify.get>>['error'], null>,
>(options: Parameters<typeof client.food.images.classify.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.images.classify.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodImagesClassifyQueryKey>
  >({
    queryKey: getFoodImagesClassifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.images.classify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodImagesClassify<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.images.classify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.images.classify.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.images.classify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodImagesClassifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.images.classify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodImagesClassifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodImagesClassify<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.images.classify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.images.classify.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.images.classify.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodImagesClassifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.images.classify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodImagesClassifyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodIngredientsAutocompleteQueryKey(
  options?: Parameters<typeof client.food.ingredients.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/autocomplete', keyArgs] as const
}

export function getFoodIngredientsAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.food.ingredients.autocomplete.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodIngredientsAutocompleteQueryKey>
  >({
    queryKey: getFoodIngredientsAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.ingredients.autocomplete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodIngredientsAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.ingredients.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodIngredientsAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodIngredientsAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.ingredients.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodIngredientsAutocompleteQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFoodIngredientsGlycemicLoadMutationKey() {
  return ['food', '/food/ingredients/glycemicLoad', 'POST'] as const
}

export function getPostFoodIngredientsGlycemicLoadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.ingredients.glycemicLoad.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.ingredients.glycemicLoad.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.food.ingredients.glycemicLoad.post>[0]
      options?: Parameters<typeof client.food.ingredients.glycemicLoad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoodIngredientsGlycemicLoadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.food.ingredients.glycemicLoad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFoodIngredientsGlycemicLoad<
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.ingredients.glycemicLoad.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.ingredients.glycemicLoad.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.food.ingredients.glycemicLoad.post>[0]
          options?: Parameters<typeof client.food.ingredients.glycemicLoad.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoodIngredientsGlycemicLoadMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFoodIngredientsMapMutationKey() {
  return ['food', '/food/ingredients/map', 'POST'] as const
}

export function getPostFoodIngredientsMapMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.food.ingredients.map.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.food.ingredients.map.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.food.ingredients.map.post>[0]
      options?: Parameters<typeof client.food.ingredients.map.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoodIngredientsMapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.food.ingredients.map.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFoodIngredientsMap<
  TError = Exclude<Awaited<ReturnType<typeof client.food.ingredients.map.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.ingredients.map.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.food.ingredients.map.post>[0]
          options?: Parameters<typeof client.food.ingredients.map.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoodIngredientsMapMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoodIngredientsSearchQueryKey(
  options?: Parameters<typeof client.food.ingredients.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/search', keyArgs] as const
}

export function getFoodIngredientsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.ingredients.search.get>>['error'], null>,
>(options?: Parameters<typeof client.food.ingredients.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.ingredients.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodIngredientsSearchQueryKey>
  >({
    queryKey: getFoodIngredientsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.ingredients.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodIngredientsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.ingredients.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.ingredients.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.ingredients.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodIngredientsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodIngredientsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.ingredients.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.ingredients.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.ingredients.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodIngredientsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodIngredientsSubstitutesQueryKey(
  options: Parameters<typeof client.food.ingredients.substitutes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/substitutes', keyArgs] as const
}

export function getFoodIngredientsSubstitutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.food.ingredients.substitutes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodIngredientsSubstitutesQueryKey>
  >({
    queryKey: getFoodIngredientsSubstitutesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.ingredients.substitutes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodIngredientsSubstitutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsSubstitutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.ingredients.substitutes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodIngredientsSubstitutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodIngredientsSubstitutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsSubstitutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.ingredients.substitutes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodIngredientsSubstitutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodIngredientsIdAmountQueryKey(
  params: Parameters<typeof client.food.ingredients>[0],
  options: Parameters<ReturnType<typeof client.food.ingredients>['amount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/{id}/amount', params, keyArgs] as const
}

export function getFoodIngredientsIdAmountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options: Parameters<ReturnType<typeof client.food.ingredients>['amount']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodIngredientsIdAmountQueryKey>
  >({
    queryKey: getFoodIngredientsIdAmountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .ingredients(params)
        .amount.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodIngredientsIdAmount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsIdAmountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.food.ingredients>['amount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFoodIngredientsIdAmountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodIngredientsIdAmount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsIdAmountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.food.ingredients>['amount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFoodIngredientsIdAmountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodIngredientsIdInformationQueryKey(
  params: Parameters<typeof client.food.ingredients>[0],
  options?: Parameters<ReturnType<typeof client.food.ingredients>['information']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/{id}/information', params, keyArgs] as const
}

export function getFoodIngredientsIdInformationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options?: Parameters<ReturnType<typeof client.food.ingredients>['information']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodIngredientsIdInformationQueryKey>
  >({
    queryKey: getFoodIngredientsIdInformationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .ingredients(params)
        .information.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodIngredientsIdInformation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsIdInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.ingredients>['information']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodIngredientsIdInformationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodIngredientsIdInformation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsIdInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.ingredients>['information']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodIngredientsIdInformationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodIngredientsIdSubstitutesQueryKey(
  params: Parameters<typeof client.food.ingredients>[0],
) {
  return ['food', '/food/ingredients/{id}/substitutes', params] as const
}

export function getFoodIngredientsIdSubstitutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options?: Parameters<ReturnType<typeof client.food.ingredients>['substitutes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodIngredientsIdSubstitutesQueryKey>
  >({
    queryKey: getFoodIngredientsIdSubstitutesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .ingredients(params)
        .substitutes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodIngredientsIdSubstitutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsIdSubstitutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.ingredients>['substitutes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodIngredientsIdSubstitutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodIngredientsIdSubstitutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.ingredients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientsIdSubstitutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.ingredients>['substitutes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodIngredientsIdSubstitutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodJokesRandomQueryKey() {
  return ['food', '/food/jokes/random'] as const
}

export function getFoodJokesRandomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.jokes.random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.jokes.random.get>>['error'], null>,
>(options?: Parameters<typeof client.food.jokes.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.jokes.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodJokesRandomQueryKey>
  >({
    queryKey: getFoodJokesRandomQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.jokes.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodJokesRandom<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.jokes.random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.jokes.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.jokes.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodJokesRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.jokes.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodJokesRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodJokesRandom<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.jokes.random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.jokes.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.jokes.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodJokesRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.jokes.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodJokesRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodMenuItemsSearchQueryKey(
  options?: Parameters<typeof client.food.menuItems.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/search', keyArgs] as const
}

export function getFoodMenuItemsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.menuItems.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.menuItems.search.get>>['error'], null>,
>(options?: Parameters<typeof client.food.menuItems.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.menuItems.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodMenuItemsSearchQueryKey>
  >({
    queryKey: getFoodMenuItemsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.menuItems.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodMenuItemsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.menuItems.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.menuItems.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.menuItems.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.menuItems.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodMenuItemsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodMenuItemsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.menuItems.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.menuItems.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.menuItems.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.menuItems.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodMenuItemsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodMenuItemsSuggestQueryKey(
  options: Parameters<typeof client.food.menuItems.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/suggest', keyArgs] as const
}

export function getFoodMenuItemsSuggestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>['error'], null>,
>(options: Parameters<typeof client.food.menuItems.suggest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodMenuItemsSuggestQueryKey>
  >({
    queryKey: getFoodMenuItemsSuggestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.menuItems.suggest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodMenuItemsSuggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.menuItems.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodMenuItemsSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodMenuItemsSuggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.menuItems.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodMenuItemsSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodMenuItemsIdQueryKey(params: Parameters<typeof client.food.menuItems>[0]) {
  return ['food', '/food/menuItems/{id}', params] as const
}

export function getFoodMenuItemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: Parameters<ReturnType<typeof client.food.menuItems>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodMenuItemsIdQueryKey>
  >({
    queryKey: getFoodMenuItemsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .menuItems(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodMenuItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodMenuItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodMenuItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodMenuItemsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodMenuItemsIdNutritionLabelQueryKey(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/{id}/nutritionLabel', params, keyArgs] as const
}

export function getFoodMenuItemsIdNutritionLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodMenuItemsIdNutritionLabelQueryKey>
  >({
    queryKey: getFoodMenuItemsIdNutritionLabelQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .menuItems(params)
        .nutritionLabel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodMenuItemsIdNutritionLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdNutritionLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodMenuItemsIdNutritionLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodMenuItemsIdNutritionLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdNutritionLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodMenuItemsIdNutritionLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodMenuItemsIdNutritionLabelPngQueryKey(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/{id}/nutritionLabel.png', params, keyArgs] as const
}

export function getFoodMenuItemsIdNutritionLabelPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodMenuItemsIdNutritionLabelPngQueryKey>
  >({
    queryKey: getFoodMenuItemsIdNutritionLabelPngQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .menuItems(params)
        ['nutritionLabel.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodMenuItemsIdNutritionLabelPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdNutritionLabelPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodMenuItemsIdNutritionLabelPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodMenuItemsIdNutritionLabelPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdNutritionLabelPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodMenuItemsIdNutritionLabelPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodMenuItemsIdNutritionWidgetQueryKey(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/{id}/nutritionWidget', params, keyArgs] as const
}

export function getFoodMenuItemsIdNutritionWidgetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodMenuItemsIdNutritionWidgetQueryKey>
  >({
    queryKey: getFoodMenuItemsIdNutritionWidgetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .menuItems(params)
        .nutritionWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodMenuItemsIdNutritionWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdNutritionWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodMenuItemsIdNutritionWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodMenuItemsIdNutritionWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdNutritionWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodMenuItemsIdNutritionWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodMenuItemsIdNutritionWidgetPngQueryKey(
  params: Parameters<typeof client.food.menuItems>[0],
) {
  return ['food', '/food/menuItems/{id}/nutritionWidget.png', params] as const
}

export function getFoodMenuItemsIdNutritionWidgetPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodMenuItemsIdNutritionWidgetPngQueryKey>
  >({
    queryKey: getFoodMenuItemsIdNutritionWidgetPngQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .menuItems(params)
        ['nutritionWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodMenuItemsIdNutritionWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdNutritionWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodMenuItemsIdNutritionWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodMenuItemsIdNutritionWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.menuItems>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodMenuItemsIdNutritionWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodMenuItemsIdNutritionWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFoodProductsClassifyMutationKey() {
  return ['food', '/food/products/classify', 'POST'] as const
}

export function getPostFoodProductsClassifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.food.products.classify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.products.classify.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.food.products.classify.post>[0]
      options?: Parameters<typeof client.food.products.classify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoodProductsClassifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.food.products.classify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFoodProductsClassify<
  TError = Exclude<Awaited<ReturnType<typeof client.food.products.classify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.products.classify.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.food.products.classify.post>[0]
          options?: Parameters<typeof client.food.products.classify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoodProductsClassifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFoodProductsClassifyBatchMutationKey() {
  return ['food', '/food/products/classifyBatch', 'POST'] as const
}

export function getPostFoodProductsClassifyBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.products.classifyBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.products.classifyBatch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.food.products.classifyBatch.post>[0]
      options?: Parameters<typeof client.food.products.classifyBatch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoodProductsClassifyBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.food.products.classifyBatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFoodProductsClassifyBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.food.products.classifyBatch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.products.classifyBatch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.food.products.classifyBatch.post>[0]
          options?: Parameters<typeof client.food.products.classifyBatch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoodProductsClassifyBatchMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoodProductsSearchQueryKey(
  options?: Parameters<typeof client.food.products.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/search', keyArgs] as const
}

export function getFoodProductsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.products.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.products.search.get>>['error'], null>,
>(options?: Parameters<typeof client.food.products.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.products.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsSearchQueryKey>
  >({
    queryKey: getFoodProductsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.products.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.products.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.products.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.products.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.products.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodProductsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodProductsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.products.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.products.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.products.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.products.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodProductsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodProductsSuggestQueryKey(
  options: Parameters<typeof client.food.products.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/suggest', keyArgs] as const
}

export function getFoodProductsSuggestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.products.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.products.suggest.get>>['error'], null>,
>(options: Parameters<typeof client.food.products.suggest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.products.suggest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsSuggestQueryKey>
  >({
    queryKey: getFoodProductsSuggestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.products.suggest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsSuggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.products.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.products.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.products.suggest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.products.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodProductsSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodProductsSuggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.products.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.products.suggest.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.products.suggest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.products.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodProductsSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodProductsUpcUpcQueryKey(
  params: Parameters<typeof client.food.products.upc>[0],
) {
  return ['food', '/food/products/upc/{upc}', params] as const
}

export function getFoodProductsUpcUpcQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products.upc>[0],
  options?: Parameters<ReturnType<typeof client.food.products.upc>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsUpcUpcQueryKey>
  >({
    queryKey: getFoodProductsUpcUpcQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.products
        .upc(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsUpcUpc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products.upc>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsUpcUpcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products.upc>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodProductsUpcUpcQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodProductsUpcUpc<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products.upc>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsUpcUpcQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products.upc>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodProductsUpcUpcQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodProductsUpcUpcComparableQueryKey(
  params: Parameters<typeof client.food.products.upc>[0],
) {
  return ['food', '/food/products/upc/{upc}/comparable', params] as const
}

export function getFoodProductsUpcUpcComparableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products.upc>[0],
  options?: Parameters<ReturnType<typeof client.food.products.upc>['comparable']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsUpcUpcComparableQueryKey>
  >({
    queryKey: getFoodProductsUpcUpcComparableQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.products
        .upc(params)
        .comparable.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsUpcUpcComparable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products.upc>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsUpcUpcComparableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products.upc>['comparable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodProductsUpcUpcComparableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodProductsUpcUpcComparable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products.upc>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsUpcUpcComparableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products.upc>['comparable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodProductsUpcUpcComparableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodProductsIdQueryKey(params: Parameters<typeof client.food.products>[0]) {
  return ['food', '/food/products/{id}', params] as const
}

export function getFoodProductsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: Parameters<ReturnType<typeof client.food.products>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsIdQueryKey>
  >({
    queryKey: getFoodProductsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .products(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodProductsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodProductsIdNutritionLabelQueryKey(
  params: Parameters<typeof client.food.products>[0],
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/{id}/nutritionLabel', params, keyArgs] as const
}

export function getFoodProductsIdNutritionLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsIdNutritionLabelQueryKey>
  >({
    queryKey: getFoodProductsIdNutritionLabelQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .products(params)
        .nutritionLabel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsIdNutritionLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdNutritionLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodProductsIdNutritionLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodProductsIdNutritionLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdNutritionLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodProductsIdNutritionLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodProductsIdNutritionLabelPngQueryKey(
  params: Parameters<typeof client.food.products>[0],
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/{id}/nutritionLabel.png', params, keyArgs] as const
}

export function getFoodProductsIdNutritionLabelPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsIdNutritionLabelPngQueryKey>
  >({
    queryKey: getFoodProductsIdNutritionLabelPngQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .products(params)
        ['nutritionLabel.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsIdNutritionLabelPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdNutritionLabelPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodProductsIdNutritionLabelPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodProductsIdNutritionLabelPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdNutritionLabelPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodProductsIdNutritionLabelPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodProductsIdNutritionWidgetQueryKey(
  params: Parameters<typeof client.food.products>[0],
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/{id}/nutritionWidget', params, keyArgs] as const
}

export function getFoodProductsIdNutritionWidgetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsIdNutritionWidgetQueryKey>
  >({
    queryKey: getFoodProductsIdNutritionWidgetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .products(params)
        .nutritionWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsIdNutritionWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdNutritionWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodProductsIdNutritionWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodProductsIdNutritionWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdNutritionWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodProductsIdNutritionWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodProductsIdNutritionWidgetPngQueryKey(
  params: Parameters<typeof client.food.products>[0],
) {
  return ['food', '/food/products/{id}/nutritionWidget.png', params] as const
}

export function getFoodProductsIdNutritionWidgetPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodProductsIdNutritionWidgetPngQueryKey>
  >({
    queryKey: getFoodProductsIdNutritionWidgetPngQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food
        .products(params)
        ['nutritionWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoodProductsIdNutritionWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdNutritionWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFoodProductsIdNutritionWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFoodProductsIdNutritionWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.food.products>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodProductsIdNutritionWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFoodProductsIdNutritionWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFoodRestaurantsSearchQueryKey(
  options?: Parameters<typeof client.food.restaurants.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/restaurants/search', keyArgs] as const
}

export function getFoodRestaurantsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.restaurants.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.restaurants.search.get>>['error'], null>,
>(options?: Parameters<typeof client.food.restaurants.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.restaurants.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodRestaurantsSearchQueryKey>
  >({
    queryKey: getFoodRestaurantsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.restaurants.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodRestaurantsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.restaurants.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.restaurants.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.restaurants.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodRestaurantsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.restaurants.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodRestaurantsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodRestaurantsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.restaurants.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.restaurants.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.restaurants.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodRestaurantsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.restaurants.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodRestaurantsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodSearchQueryKey(options: Parameters<typeof client.food.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/search', keyArgs] as const
}

export function getFoodSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.search.get>>['error'], null>,
>(options: Parameters<typeof client.food.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodSearchQueryKey>
  >({
    queryKey: getFoodSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodSearch<
  TData = Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodSearch<
  TData = Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodSiteSearchQueryKey(
  options: Parameters<typeof client.food.site.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/site/search', keyArgs] as const
}

export function getFoodSiteSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.site.search.get>>['error'], null>,
>(options: Parameters<typeof client.food.site.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodSiteSearchQueryKey>
  >({
    queryKey: getFoodSiteSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.site.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodSiteSearch<
  TData = Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.site.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodSiteSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.site.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodSiteSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodSiteSearch<
  TData = Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.site.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodSiteSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.site.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodSiteSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodTriviaRandomQueryKey() {
  return ['food', '/food/trivia/random'] as const
}

export function getFoodTriviaRandomQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.trivia.random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.trivia.random.get>>['error'], null>,
>(options?: Parameters<typeof client.food.trivia.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.trivia.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodTriviaRandomQueryKey>
  >({
    queryKey: getFoodTriviaRandomQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.trivia.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodTriviaRandom<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.trivia.random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.trivia.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.trivia.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodTriviaRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.trivia.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodTriviaRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodTriviaRandom<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.trivia.random.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.trivia.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.trivia.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodTriviaRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.trivia.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodTriviaRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodVideosSearchQueryKey(
  options?: Parameters<typeof client.food.videos.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/videos/search', keyArgs] as const
}

export function getFoodVideosSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.videos.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.videos.search.get>>['error'], null>,
>(options?: Parameters<typeof client.food.videos.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.videos.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodVideosSearchQueryKey>
  >({
    queryKey: getFoodVideosSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.videos.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodVideosSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.videos.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.videos.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.videos.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodVideosSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodVideosSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodVideosSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.videos.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.videos.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.videos.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodVideosSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodVideosSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodWineDescriptionQueryKey(
  options: Parameters<typeof client.food.wine.description.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/wine/description', keyArgs] as const
}

export function getFoodWineDescriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.description.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.description.get>>['error'], null>,
>(options: Parameters<typeof client.food.wine.description.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.wine.description.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodWineDescriptionQueryKey>
  >({
    queryKey: getFoodWineDescriptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.wine.description.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodWineDescription<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.description.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.description.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.wine.description.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodWineDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.description.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodWineDescriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodWineDescription<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.description.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.description.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.wine.description.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodWineDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.description.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodWineDescriptionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodWineDishesQueryKey(
  options: Parameters<typeof client.food.wine.dishes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/wine/dishes', keyArgs] as const
}

export function getFoodWineDishesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.dishes.get>>['error'], null>,
>(options: Parameters<typeof client.food.wine.dishes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodWineDishesQueryKey>
  >({
    queryKey: getFoodWineDishesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.wine.dishes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodWineDishes<
  TData = Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.dishes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodWineDishesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.dishes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodWineDishesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodWineDishes<
  TData = Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.dishes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodWineDishesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.dishes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodWineDishesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodWinePairingQueryKey(
  options: Parameters<typeof client.food.wine.pairing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/wine/pairing', keyArgs] as const
}

export function getFoodWinePairingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.pairing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.pairing.get>>['error'], null>,
>(options: Parameters<typeof client.food.wine.pairing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.food.wine.pairing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoodWinePairingQueryKey>
  >({
    queryKey: getFoodWinePairingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.wine.pairing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodWinePairing<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.pairing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.pairing.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.wine.pairing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodWinePairingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.pairing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodWinePairingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodWinePairing<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.pairing.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.pairing.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.food.wine.pairing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoodWinePairingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.pairing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodWinePairingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodWineRecommendationQueryKey(
  options: Parameters<typeof client.food.wine.recommendation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/wine/recommendation', keyArgs] as const
}

export function getFoodWineRecommendationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.recommendation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.recommendation.get>>['error'], null>,
>(options: Parameters<typeof client.food.wine.recommendation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.food.wine.recommendation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodWineRecommendationQueryKey>
  >({
    queryKey: getFoodWineRecommendationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.wine.recommendation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodWineRecommendation<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.recommendation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.recommendation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.wine.recommendation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodWineRecommendationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.recommendation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodWineRecommendationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodWineRecommendation<
  TData = Extract<
    Awaited<ReturnType<typeof client.food.wine.recommendation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.recommendation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.food.wine.recommendation.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodWineRecommendationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.recommendation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodWineRecommendationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMealplannerGenerateQueryKey(
  options?: Parameters<typeof client.mealplanner.generate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mealplanner', '/mealplanner/generate', keyArgs] as const
}

export function getMealplannerGenerateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.mealplanner.generate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mealplanner.generate.get>>['error'], null>,
>(options?: Parameters<typeof client.mealplanner.generate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mealplanner.generate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMealplannerGenerateQueryKey>
  >({
    queryKey: getMealplannerGenerateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mealplanner.generate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMealplannerGenerate<
  TData = Extract<
    Awaited<ReturnType<typeof client.mealplanner.generate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mealplanner.generate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mealplanner.generate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerGenerateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mealplanner.generate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMealplannerGenerateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMealplannerGenerate<
  TData = Extract<
    Awaited<ReturnType<typeof client.mealplanner.generate.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mealplanner.generate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.mealplanner.generate.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerGenerateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mealplanner.generate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMealplannerGenerateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMealplannerUsernameDayDateMutationKey() {
  return ['mealplanner', '/mealplanner/{username}/day/{date}', 'DELETE'] as const
}

export function getDeleteMealplannerUsernameDayDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['day']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMealplannerUsernameDayDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mealplanner(params).day(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMealplannerUsernameDayDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['day']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>[0]
          options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMealplannerUsernameDayDateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMealplannerUsernameItemsMutationKey() {
  return ['mealplanner', '/mealplanner/{username}/items', 'POST'] as const
}

export function getPostMealplannerUsernameItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mealplanner>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mealplanner>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mealplanner>['items']['post']>[0]
      options: Parameters<ReturnType<typeof client.mealplanner>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMealplannerUsernameItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mealplanner(params).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMealplannerUsernameItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mealplanner>['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.mealplanner>['items']['post']>[0]
          options: Parameters<ReturnType<typeof client.mealplanner>['items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMealplannerUsernameItemsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMealplannerUsernameItemsIdMutationKey() {
  return ['mealplanner', '/mealplanner/{username}/items/{id}', 'DELETE'] as const
}

export function getDeleteMealplannerUsernameItemsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMealplannerUsernameItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mealplanner(params).items(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMealplannerUsernameItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMealplannerUsernameItemsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMealplannerUsernameShoppingListQueryKey(
  params: Parameters<typeof client.mealplanner>[0],
  options: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mealplanner', '/mealplanner/{username}/shopping-list', params, keyArgs] as const
}

export function getMealplannerUsernameShoppingListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMealplannerUsernameShoppingListQueryKey>
  >({
    queryKey: getMealplannerUsernameShoppingListQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mealplanner(params)
        ['shopping-list'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMealplannerUsernameShoppingList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerUsernameShoppingListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMealplannerUsernameShoppingListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMealplannerUsernameShoppingList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerUsernameShoppingListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMealplannerUsernameShoppingListQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMealplannerUsernameShoppingListItemsMutationKey() {
  return ['mealplanner', '/mealplanner/{username}/shopping-list/items', 'POST'] as const
}

export function getPostMealplannerUsernameShoppingListItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mealplanner>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['items']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.mealplanner>['shopping-list']['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMealplannerUsernameShoppingListItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mealplanner(params)
        ['shopping-list'].items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMealplannerUsernameShoppingListItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.mealplanner>['shopping-list']['items']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.mealplanner>['shopping-list']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMealplannerUsernameShoppingListItemsMutationOptions<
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

export function getDeleteMealplannerUsernameShoppingListItemsIdMutationKey() {
  return ['mealplanner', '/mealplanner/{username}/shopping-list/items/{id}', 'DELETE'] as const
}

export function getDeleteMealplannerUsernameShoppingListItemsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['items']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMealplannerUsernameShoppingListItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mealplanner(params)
        ['shopping-list'].items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMealplannerUsernameShoppingListItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['items']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['items']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMealplannerUsernameShoppingListItemsIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMealplannerUsernameShoppingListStartDateEndDateMutationKey() {
  return [
    'mealplanner',
    '/mealplanner/{username}/shopping-list/{start-date}/{end-date}',
    'POST',
  ] as const
}

export function getPostMealplannerUsernameShoppingListStartDateEndDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMealplannerUsernameShoppingListStartDateEndDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mealplanner(params)
        ['shopping-list'](params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMealplannerUsernameShoppingListStartDateEndDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMealplannerUsernameShoppingListStartDateEndDateMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMealplannerUsernameTemplatesQueryKey(
  params: Parameters<typeof client.mealplanner>[0],
  options: Parameters<ReturnType<typeof client.mealplanner>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mealplanner', '/mealplanner/{username}/templates', params, keyArgs] as const
}

export function getMealplannerUsernameTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options: Parameters<ReturnType<typeof client.mealplanner>['templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMealplannerUsernameTemplatesQueryKey>
  >({
    queryKey: getMealplannerUsernameTemplatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mealplanner(params)
        .templates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMealplannerUsernameTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerUsernameTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mealplanner>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMealplannerUsernameTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMealplannerUsernameTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerUsernameTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mealplanner>['templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMealplannerUsernameTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMealplannerUsernameTemplatesMutationKey() {
  return ['mealplanner', '/mealplanner/{username}/templates', 'POST'] as const
}

export function getPostMealplannerUsernameTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.mealplanner>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mealplanner>['templates']['post']>[0]
      options: Parameters<ReturnType<typeof client.mealplanner>['templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMealplannerUsernameTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mealplanner(params).templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMealplannerUsernameTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.mealplanner>['templates']['post']>[0]
          options: Parameters<ReturnType<typeof client.mealplanner>['templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMealplannerUsernameTemplatesMutationOptions<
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

export function getMealplannerUsernameTemplatesIdQueryKey(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['templates']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'mealplanner',
    '/mealplanner/{username}/templates/{id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMealplannerUsernameTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['templates']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMealplannerUsernameTemplatesIdQueryKey>
  >({
    queryKey: getMealplannerUsernameTemplatesIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mealplanner(params)
        .templates(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMealplannerUsernameTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['templates']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerUsernameTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMealplannerUsernameTemplatesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMealplannerUsernameTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['templates']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerUsernameTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMealplannerUsernameTemplatesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMealplannerUsernameTemplatesIdMutationKey() {
  return ['mealplanner', '/mealplanner/{username}/templates/{id}', 'DELETE'] as const
}

export function getDeleteMealplannerUsernameTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['templates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.mealplanner>['templates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMealplannerUsernameTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mealplanner(params)
        .templates(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMealplannerUsernameTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.mealplanner>['templates']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.mealplanner>['templates']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMealplannerUsernameTemplatesIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMealplannerUsernameWeekStartDateQueryKey(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['week']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'mealplanner',
    '/mealplanner/{username}/week/{start-date}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMealplannerUsernameWeekStartDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['week']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMealplannerUsernameWeekStartDateQueryKey>
  >({
    queryKey: getMealplannerUsernameWeekStartDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mealplanner(params)
        .week(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMealplannerUsernameWeekStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['week']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerUsernameWeekStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMealplannerUsernameWeekStartDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMealplannerUsernameWeekStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mealplanner>[0],
  params2: Parameters<ReturnType<typeof client.mealplanner>['week']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMealplannerUsernameWeekStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMealplannerUsernameWeekStartDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRecipesAnalyzeMutationKey() {
  return ['recipes', '/recipes/analyze', 'POST'] as const
}

export function getPostRecipesAnalyzeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.analyze.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.analyze.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.analyze.post>[0]
      options?: Parameters<typeof client.recipes.analyze.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.analyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesAnalyze<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.analyze.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.recipes.analyze.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.analyze.post>[0]
          options?: Parameters<typeof client.recipes.analyze.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesAnalyzeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecipesAnalyzeInstructionsMutationKey() {
  return ['recipes', '/recipes/analyzeInstructions', 'POST'] as const
}

export function getPostRecipesAnalyzeInstructionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.analyzeInstructions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.analyzeInstructions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.analyzeInstructions.post>[0]
      options?: Parameters<typeof client.recipes.analyzeInstructions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesAnalyzeInstructionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.analyzeInstructions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesAnalyzeInstructions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.analyzeInstructions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.analyzeInstructions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.analyzeInstructions.post>[0]
          options?: Parameters<typeof client.recipes.analyzeInstructions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesAnalyzeInstructionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipesAutocompleteQueryKey(
  options?: Parameters<typeof client.recipes.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/autocomplete', keyArgs] as const
}

export function getRecipesAutocompleteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.autocomplete.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.autocomplete.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.autocomplete.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesAutocompleteQueryKey>
  >({
    queryKey: getRecipesAutocompleteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.autocomplete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.autocomplete.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipesAutocompleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesAutocomplete<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.autocomplete.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.autocomplete.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.autocomplete.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesAutocompleteQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipesAutocompleteQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesComplexSearchQueryKey(
  options?: Parameters<typeof client.recipes.complexSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/complexSearch', keyArgs] as const
}

export function getRecipesComplexSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.complexSearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.complexSearch.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.complexSearch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.complexSearch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesComplexSearchQueryKey>
  >({
    queryKey: getRecipesComplexSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.complexSearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesComplexSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.complexSearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.complexSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.complexSearch.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesComplexSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.complexSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipesComplexSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesComplexSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.complexSearch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.complexSearch.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.complexSearch.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesComplexSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.complexSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipesComplexSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesConvertQueryKey(
  options: Parameters<typeof client.recipes.convert.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/convert', keyArgs] as const
}

export function getRecipesConvertQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.convert.get>>['error'], null>,
>(options: Parameters<typeof client.recipes.convert.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesConvertQueryKey>
  >({
    queryKey: getRecipesConvertQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.convert.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesConvert<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesConvertQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRecipesConvertQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesConvert<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesConvertQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRecipesConvertQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRecipesCuisineMutationKey() {
  return ['recipes', '/recipes/cuisine', 'POST'] as const
}

export function getPostRecipesCuisineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.cuisine.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.cuisine.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.cuisine.post>[0]
      options?: Parameters<typeof client.recipes.cuisine.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesCuisineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.cuisine.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesCuisine<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.cuisine.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.recipes.cuisine.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.cuisine.post>[0]
          options?: Parameters<typeof client.recipes.cuisine.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesCuisineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipesExtractQueryKey(
  options: Parameters<typeof client.recipes.extract.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/extract', keyArgs] as const
}

export function getRecipesExtractQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.extract.get>>['error'], null>,
>(options: Parameters<typeof client.recipes.extract.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesExtractQueryKey>
  >({
    queryKey: getRecipesExtractQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.extract.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesExtract<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.extract.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesExtractQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.extract.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRecipesExtractQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesExtract<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.extract.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesExtractQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.extract.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRecipesExtractQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesFindByIngredientsQueryKey(
  options?: Parameters<typeof client.recipes.findByIngredients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/findByIngredients', keyArgs] as const
}

export function getRecipesFindByIngredientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.findByIngredients.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesFindByIngredientsQueryKey>
  >({
    queryKey: getRecipesFindByIngredientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.findByIngredients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesFindByIngredients<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesFindByIngredientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.findByIngredients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipesFindByIngredientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesFindByIngredients<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesFindByIngredientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.findByIngredients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipesFindByIngredientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesFindByNutrientsQueryKey(
  options?: Parameters<typeof client.recipes.findByNutrients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/findByNutrients', keyArgs] as const
}

export function getRecipesFindByNutrientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.findByNutrients.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesFindByNutrientsQueryKey>
  >({
    queryKey: getRecipesFindByNutrientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.findByNutrients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesFindByNutrients<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesFindByNutrientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.findByNutrients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipesFindByNutrientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesFindByNutrients<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesFindByNutrientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.findByNutrients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipesFindByNutrientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesGuessNutritionQueryKey(
  options: Parameters<typeof client.recipes.guessNutrition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/guessNutrition', keyArgs] as const
}

export function getRecipesGuessNutritionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>['error'], null>,
>(options: Parameters<typeof client.recipes.guessNutrition.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesGuessNutritionQueryKey>
  >({
    queryKey: getRecipesGuessNutritionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.guessNutrition.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesGuessNutrition<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesGuessNutritionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.guessNutrition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRecipesGuessNutritionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesGuessNutrition<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesGuessNutritionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.guessNutrition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRecipesGuessNutritionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesInformationBulkQueryKey(
  options: Parameters<typeof client.recipes.informationBulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/informationBulk', keyArgs] as const
}

export function getRecipesInformationBulkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.informationBulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.informationBulk.get>>['error'], null>,
>(options: Parameters<typeof client.recipes.informationBulk.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.informationBulk.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesInformationBulkQueryKey>
  >({
    queryKey: getRecipesInformationBulkQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.informationBulk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesInformationBulk<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.informationBulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.informationBulk.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.informationBulk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesInformationBulkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.informationBulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRecipesInformationBulkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesInformationBulk<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.informationBulk.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.informationBulk.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.informationBulk.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesInformationBulkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.informationBulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRecipesInformationBulkQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRecipesParseIngredientsMutationKey() {
  return ['recipes', '/recipes/parseIngredients', 'POST'] as const
}

export function getPostRecipesParseIngredientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.parseIngredients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.parseIngredients.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.parseIngredients.post>[0]
      options?: Parameters<typeof client.recipes.parseIngredients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesParseIngredientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.parseIngredients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesParseIngredients<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.parseIngredients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.parseIngredients.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.parseIngredients.post>[0]
          options?: Parameters<typeof client.recipes.parseIngredients.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesParseIngredientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipesQueriesAnalyzeQueryKey(
  options: Parameters<typeof client.recipes.queries.analyze.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/queries/analyze', keyArgs] as const
}

export function getRecipesQueriesAnalyzeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>['error'], null>,
>(options: Parameters<typeof client.recipes.queries.analyze.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesQueriesAnalyzeQueryKey>
  >({
    queryKey: getRecipesQueriesAnalyzeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.queries.analyze.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesQueriesAnalyze<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesQueriesAnalyzeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.queries.analyze.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRecipesQueriesAnalyzeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesQueriesAnalyze<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesQueriesAnalyzeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.queries.analyze.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRecipesQueriesAnalyzeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesQuickAnswerQueryKey(
  options: Parameters<typeof client.recipes.quickAnswer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/quickAnswer', keyArgs] as const
}

export function getRecipesQuickAnswerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>['error'], null>,
>(options: Parameters<typeof client.recipes.quickAnswer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesQuickAnswerQueryKey>
  >({
    queryKey: getRecipesQuickAnswerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.quickAnswer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesQuickAnswer<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesQuickAnswerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.quickAnswer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getRecipesQuickAnswerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesQuickAnswer<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesQuickAnswerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.quickAnswer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getRecipesQuickAnswerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesRandomQueryKey(
  options?: Parameters<typeof client.recipes.random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/random', keyArgs] as const
}

export function getRecipesRandomQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(options?: Parameters<typeof client.recipes.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesRandomQueryKey>
  >({
    queryKey: getRecipesRandomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipes.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesRandom<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipesRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesRandom<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesRandomQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipesRandomQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRecipesVisualizeEquipmentMutationKey() {
  return ['recipes', '/recipes/visualizeEquipment', 'POST'] as const
}

export function getPostRecipesVisualizeEquipmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.visualizeEquipment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.visualizeEquipment.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.visualizeEquipment.post>[0]
      options?: Parameters<typeof client.recipes.visualizeEquipment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesVisualizeEquipmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.visualizeEquipment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesVisualizeEquipment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.visualizeEquipment.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.visualizeEquipment.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.visualizeEquipment.post>[0]
          options?: Parameters<typeof client.recipes.visualizeEquipment.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesVisualizeEquipmentMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecipesVisualizeIngredientsMutationKey() {
  return ['recipes', '/recipes/visualizeIngredients', 'POST'] as const
}

export function getPostRecipesVisualizeIngredientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.visualizeIngredients.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.visualizeIngredients.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.visualizeIngredients.post>[0]
      options?: Parameters<typeof client.recipes.visualizeIngredients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesVisualizeIngredientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.visualizeIngredients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesVisualizeIngredients<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.visualizeIngredients.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.visualizeIngredients.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.visualizeIngredients.post>[0]
          options?: Parameters<typeof client.recipes.visualizeIngredients.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesVisualizeIngredientsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecipesVisualizeNutritionMutationKey() {
  return ['recipes', '/recipes/visualizeNutrition', 'POST'] as const
}

export function getPostRecipesVisualizeNutritionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.visualizeNutrition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.visualizeNutrition.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.visualizeNutrition.post>[0]
      options?: Parameters<typeof client.recipes.visualizeNutrition.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesVisualizeNutritionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.visualizeNutrition.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesVisualizeNutrition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.visualizeNutrition.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.visualizeNutrition.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.visualizeNutrition.post>[0]
          options?: Parameters<typeof client.recipes.visualizeNutrition.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesVisualizeNutritionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecipesVisualizePriceEstimatorMutationKey() {
  return ['recipes', '/recipes/visualizePriceEstimator', 'POST'] as const
}

export function getPostRecipesVisualizePriceEstimatorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.visualizePriceEstimator.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.visualizePriceEstimator.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.visualizePriceEstimator.post>[0]
      options?: Parameters<typeof client.recipes.visualizePriceEstimator.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesVisualizePriceEstimatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.visualizePriceEstimator.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesVisualizePriceEstimator<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipes.visualizePriceEstimator.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.visualizePriceEstimator.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.visualizePriceEstimator.post>[0]
          options?: Parameters<typeof client.recipes.visualizePriceEstimator.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesVisualizePriceEstimatorMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecipesVisualizeRecipeMutationKey() {
  return ['recipes', '/recipes/visualizeRecipe', 'POST'] as const
}

export function getPostRecipesVisualizeRecipeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.visualizeRecipe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.visualizeRecipe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.visualizeRecipe.post>[0]
      options?: Parameters<typeof client.recipes.visualizeRecipe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesVisualizeRecipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.visualizeRecipe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesVisualizeRecipe<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.visualizeRecipe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.visualizeRecipe.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.visualizeRecipe.post>[0]
          options?: Parameters<typeof client.recipes.visualizeRecipe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesVisualizeRecipeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecipesVisualizeTasteMutationKey() {
  return ['recipes', '/recipes/visualizeTaste', 'POST'] as const
}

export function getPostRecipesVisualizeTasteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.visualizeTaste.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipes.visualizeTaste.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipes.visualizeTaste.post>[0]
      options?: Parameters<typeof client.recipes.visualizeTaste.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipesVisualizeTasteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipes.visualizeTaste.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipesVisualizeTaste<
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.visualizeTaste.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipes.visualizeTaste.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipes.visualizeTaste.post>[0]
          options?: Parameters<typeof client.recipes.visualizeTaste.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipesVisualizeTasteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecipesIdAnalyzedInstructionsQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/analyzedInstructions', params, keyArgs] as const
}

export function getRecipesIdAnalyzedInstructionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdAnalyzedInstructionsQueryKey>
  >({
    queryKey: getRecipesIdAnalyzedInstructionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .analyzedInstructions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdAnalyzedInstructions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdAnalyzedInstructionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdAnalyzedInstructionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdAnalyzedInstructions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdAnalyzedInstructionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdAnalyzedInstructionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdCardQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/card', params, keyArgs] as const
}

export function getRecipesIdCardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['card']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdCardQueryKey>
  >({
    queryKey: getRecipesIdCardQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .card.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['card']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipesIdCardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesIdCard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdCardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['card']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipesIdCardQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesIdEquipmentWidgetQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/equipmentWidget', params, keyArgs] as const
}

export function getRecipesIdEquipmentWidgetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdEquipmentWidgetQueryKey>
  >({
    queryKey: getRecipesIdEquipmentWidgetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .equipmentWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdEquipmentWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdEquipmentWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdEquipmentWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdEquipmentWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdEquipmentWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdEquipmentWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdEquipmentWidgetJsonQueryKey(
  params: Parameters<typeof client.recipes>[0],
) {
  return ['recipes', '/recipes/{id}/equipmentWidget.json', params] as const
}

export function getRecipesIdEquipmentWidgetJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdEquipmentWidgetJsonQueryKey>
  >({
    queryKey: getRecipesIdEquipmentWidgetJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['equipmentWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdEquipmentWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdEquipmentWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdEquipmentWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdEquipmentWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdEquipmentWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdEquipmentWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdEquipmentWidgetPngQueryKey(
  params: Parameters<typeof client.recipes>[0],
) {
  return ['recipes', '/recipes/{id}/equipmentWidget.png', params] as const
}

export function getRecipesIdEquipmentWidgetPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdEquipmentWidgetPngQueryKey>
  >({
    queryKey: getRecipesIdEquipmentWidgetPngQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['equipmentWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdEquipmentWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdEquipmentWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdEquipmentWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdEquipmentWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdEquipmentWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdEquipmentWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdInformationQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['information']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/information', params, keyArgs] as const
}

export function getRecipesIdInformationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['information']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdInformationQueryKey>
  >({
    queryKey: getRecipesIdInformationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .information.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdInformation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['information']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdInformationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdInformation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['information']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdInformationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdIngredientWidgetQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/ingredientWidget', params, keyArgs] as const
}

export function getRecipesIdIngredientWidgetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdIngredientWidgetQueryKey>
  >({
    queryKey: getRecipesIdIngredientWidgetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .ingredientWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdIngredientWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdIngredientWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdIngredientWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdIngredientWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdIngredientWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdIngredientWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdIngredientWidgetJsonQueryKey(
  params: Parameters<typeof client.recipes>[0],
) {
  return ['recipes', '/recipes/{id}/ingredientWidget.json', params] as const
}

export function getRecipesIdIngredientWidgetJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdIngredientWidgetJsonQueryKey>
  >({
    queryKey: getRecipesIdIngredientWidgetJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['ingredientWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdIngredientWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdIngredientWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdIngredientWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdIngredientWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdIngredientWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdIngredientWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdIngredientWidgetPngQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/ingredientWidget.png', params, keyArgs] as const
}

export function getRecipesIdIngredientWidgetPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdIngredientWidgetPngQueryKey>
  >({
    queryKey: getRecipesIdIngredientWidgetPngQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['ingredientWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdIngredientWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdIngredientWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdIngredientWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdIngredientWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdIngredientWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdIngredientWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdNutritionLabelQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/nutritionLabel', params, keyArgs] as const
}

export function getRecipesIdNutritionLabelQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdNutritionLabelQueryKey>
  >({
    queryKey: getRecipesIdNutritionLabelQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .nutritionLabel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdNutritionLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdNutritionLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdNutritionLabel<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionLabelQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdNutritionLabelQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdNutritionLabelPngQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/nutritionLabel.png', params, keyArgs] as const
}

export function getRecipesIdNutritionLabelPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdNutritionLabelPngQueryKey>
  >({
    queryKey: getRecipesIdNutritionLabelPngQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['nutritionLabel.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdNutritionLabelPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionLabelPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdNutritionLabelPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdNutritionLabelPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionLabelPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdNutritionLabelPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdNutritionWidgetQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/nutritionWidget', params, keyArgs] as const
}

export function getRecipesIdNutritionWidgetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdNutritionWidgetQueryKey>
  >({
    queryKey: getRecipesIdNutritionWidgetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .nutritionWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdNutritionWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdNutritionWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdNutritionWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdNutritionWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdNutritionWidgetJsonQueryKey(
  params: Parameters<typeof client.recipes>[0],
) {
  return ['recipes', '/recipes/{id}/nutritionWidget.json', params] as const
}

export function getRecipesIdNutritionWidgetJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdNutritionWidgetJsonQueryKey>
  >({
    queryKey: getRecipesIdNutritionWidgetJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['nutritionWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdNutritionWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdNutritionWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdNutritionWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdNutritionWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdNutritionWidgetPngQueryKey(
  params: Parameters<typeof client.recipes>[0],
) {
  return ['recipes', '/recipes/{id}/nutritionWidget.png', params] as const
}

export function getRecipesIdNutritionWidgetPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdNutritionWidgetPngQueryKey>
  >({
    queryKey: getRecipesIdNutritionWidgetPngQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['nutritionWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdNutritionWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdNutritionWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdNutritionWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdNutritionWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdNutritionWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdPriceBreakdownWidgetQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/priceBreakdownWidget', params, keyArgs] as const
}

export function getRecipesIdPriceBreakdownWidgetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdPriceBreakdownWidgetQueryKey>
  >({
    queryKey: getRecipesIdPriceBreakdownWidgetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .priceBreakdownWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdPriceBreakdownWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdPriceBreakdownWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdPriceBreakdownWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdPriceBreakdownWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdPriceBreakdownWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdPriceBreakdownWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdPriceBreakdownWidgetJsonQueryKey(
  params: Parameters<typeof client.recipes>[0],
) {
  return ['recipes', '/recipes/{id}/priceBreakdownWidget.json', params] as const
}

export function getRecipesIdPriceBreakdownWidgetJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdPriceBreakdownWidgetJsonQueryKey>
  >({
    queryKey: getRecipesIdPriceBreakdownWidgetJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['priceBreakdownWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdPriceBreakdownWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdPriceBreakdownWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdPriceBreakdownWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdPriceBreakdownWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdPriceBreakdownWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdPriceBreakdownWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdPriceBreakdownWidgetPngQueryKey(
  params: Parameters<typeof client.recipes>[0],
) {
  return ['recipes', '/recipes/{id}/priceBreakdownWidget.png', params] as const
}

export function getRecipesIdPriceBreakdownWidgetPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdPriceBreakdownWidgetPngQueryKey>
  >({
    queryKey: getRecipesIdPriceBreakdownWidgetPngQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['priceBreakdownWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdPriceBreakdownWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdPriceBreakdownWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdPriceBreakdownWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdPriceBreakdownWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdPriceBreakdownWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdPriceBreakdownWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdSimilarQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/similar', params, keyArgs] as const
}

export function getRecipesIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdSimilarQueryKey>
  >({
    queryKey: getRecipesIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipesIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipesIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesIdSummaryQueryKey(params: Parameters<typeof client.recipes>[0]) {
  return ['recipes', '/recipes/{id}/summary', params] as const
}

export function getRecipesIdSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdSummaryQueryKey>
  >({
    queryKey: getRecipesIdSummaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipesIdSummaryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipesIdSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipesIdSummaryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipesIdTasteWidgetQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/tasteWidget', params, keyArgs] as const
}

export function getRecipesIdTasteWidgetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdTasteWidgetQueryKey>
  >({
    queryKey: getRecipesIdTasteWidgetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        .tasteWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdTasteWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdTasteWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdTasteWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdTasteWidget<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdTasteWidgetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdTasteWidgetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdTasteWidgetJsonQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/tasteWidget.json', params, keyArgs] as const
}

export function getRecipesIdTasteWidgetJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdTasteWidgetJsonQueryKey>
  >({
    queryKey: getRecipesIdTasteWidgetJsonQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['tasteWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdTasteWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdTasteWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdTasteWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdTasteWidgetJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdTasteWidgetJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdTasteWidgetJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipesIdTasteWidgetPngQueryKey(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/tasteWidget.png', params, keyArgs] as const
}

export function getRecipesIdTasteWidgetPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipesIdTasteWidgetPngQueryKey>
  >({
    queryKey: getRecipesIdTasteWidgetPngQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .recipes(params)
        ['tasteWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRecipesIdTasteWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdTasteWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipesIdTasteWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipesIdTasteWidgetPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recipes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipesIdTasteWidgetPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipesIdTasteWidgetPngQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersConnectMutationKey() {
  return ['users', '/users/connect', 'POST'] as const
}

export function getPostUsersConnectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.connect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.connect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.connect.post>[0]
      options?: Parameters<typeof client.users.connect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.users.connect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.connect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.connect.post>[0]
          options?: Parameters<typeof client.users.connect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersConnectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
