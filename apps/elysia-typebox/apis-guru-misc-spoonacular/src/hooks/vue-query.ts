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

export function getFoodConverseQueryOptions(
  options: Parameters<typeof client.food.converse.get>[0],
) {
  return {
    queryKey: getFoodConverseQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.converse.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFoodConverse<
  TData = Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.converse.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.food.converse.get>>, { error: null }>['data'],
          ReturnType<typeof getFoodConverseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.converse.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodConverseQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.converse.get({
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

export function getFoodConverseSuggestQueryKey(
  options: Parameters<typeof client.food.converse.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/converse/suggest', keyArgs] as const
}

export function getFoodConverseSuggestQueryOptions(
  options: Parameters<typeof client.food.converse.suggest.get>[0],
) {
  return {
    queryKey: getFoodConverseSuggestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.converse.suggest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.converse.suggest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.converse.suggest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodConverseSuggestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.converse.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodConverseSuggestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.converse.suggest.get({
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

export function getFoodCustomFoodsSearchQueryKey(
  options: Parameters<typeof client.food.customFoods.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/customFoods/search', keyArgs] as const
}

export function getFoodCustomFoodsSearchQueryOptions(
  options: Parameters<typeof client.food.customFoods.search.get>[0],
) {
  return {
    queryKey: getFoodCustomFoodsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.customFoods.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.customFoods.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.customFoods.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodCustomFoodsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.customFoods.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodCustomFoodsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.customFoods.search.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.food.detect.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.food.detect.post>[0]
            options?: Parameters<typeof client.food.detect.post>[1]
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

export function getFoodImagesAnalyzeQueryOptions(
  options: Parameters<typeof client.food.images.analyze.get>[0],
) {
  return {
    queryKey: getFoodImagesAnalyzeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.images.analyze.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.images.analyze.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.images.analyze.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodImagesAnalyzeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.images.analyze.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodImagesAnalyzeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.images.analyze.get({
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

export function getFoodImagesClassifyQueryKey(
  options: Parameters<typeof client.food.images.classify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/images/classify', keyArgs] as const
}

export function getFoodImagesClassifyQueryOptions(
  options: Parameters<typeof client.food.images.classify.get>[0],
) {
  return {
    queryKey: getFoodImagesClassifyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.images.classify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.images.classify.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.images.classify.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodImagesClassifyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.images.classify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodImagesClassifyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.images.classify.get({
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

export function getFoodIngredientsAutocompleteQueryKey(
  options?: Parameters<typeof client.food.ingredients.autocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/autocomplete', keyArgs] as const
}

export function getFoodIngredientsAutocompleteQueryOptions(
  options?: Parameters<typeof client.food.ingredients.autocomplete.get>[0],
) {
  return {
    queryKey: getFoodIngredientsAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.ingredients.autocomplete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.ingredients.autocomplete.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodIngredientsAutocompleteQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getFoodIngredientsAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.ingredients.autocomplete.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getFoodIngredientsSearchQueryOptions(
  options?: Parameters<typeof client.food.ingredients.search.get>[0],
) {
  return {
    queryKey: getFoodIngredientsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.ingredients.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.ingredients.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.ingredients.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodIngredientsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.ingredients.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodIngredientsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.ingredients.search.get({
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

export function getFoodIngredientsSubstitutesQueryKey(
  options: Parameters<typeof client.food.ingredients.substitutes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/substitutes', keyArgs] as const
}

export function getFoodIngredientsSubstitutesQueryOptions(
  options: Parameters<typeof client.food.ingredients.substitutes.get>[0],
) {
  return {
    queryKey: getFoodIngredientsSubstitutesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.ingredients.substitutes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.ingredients.substitutes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodIngredientsSubstitutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.ingredients.substitutes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodIngredientsSubstitutesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.ingredients.substitutes.get({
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

export function getFoodIngredientsIdAmountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
  options: Parameters<ReturnType<typeof client.food.ingredients>['amount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/{id}/amount', toValue(params), keyArgs] as const
}

export function getFoodIngredientsIdAmountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
  options: Parameters<ReturnType<typeof client.food.ingredients>['amount']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodIngredientsIdAmountQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .ingredients(toValue(params))
        .amount.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['amount']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodIngredientsIdAmountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodIngredientsIdAmountQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .ingredients(toValue(params))
          .amount.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodIngredientsIdInformationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
  options?: Parameters<ReturnType<typeof client.food.ingredients>['information']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredients/{id}/information', toValue(params), keyArgs] as const
}

export function getFoodIngredientsIdInformationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
  options?: Parameters<ReturnType<typeof client.food.ingredients>['information']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodIngredientsIdInformationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .ingredients(toValue(params))
        .information.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['information']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodIngredientsIdInformationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodIngredientsIdInformationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .ingredients(toValue(params))
          .information.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodIngredientsIdSubstitutesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
) {
  return ['food', '/food/ingredients/{id}/substitutes', toValue(params)] as const
}

export function getFoodIngredientsIdSubstitutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
  options?: Parameters<ReturnType<typeof client.food.ingredients>['substitutes']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodIngredientsIdSubstitutesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .ingredients(toValue(params))
        .substitutes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.ingredients>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.ingredients>['substitutes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodIngredientsIdSubstitutesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodIngredientsIdSubstitutesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .ingredients(toValue(params))
          .substitutes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodJokesRandomQueryKey() {
  return ['food', '/food/jokes/random'] as const
}

export function getFoodJokesRandomQueryOptions(
  options?: Parameters<typeof client.food.jokes.random.get>[0],
) {
  return {
    queryKey: getFoodJokesRandomQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.jokes.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.jokes.random.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.jokes.random.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodJokesRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.jokes.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodJokesRandomQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.jokes.random.get({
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

export function getFoodMenuItemsSearchQueryKey(
  options?: Parameters<typeof client.food.menuItems.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/search', keyArgs] as const
}

export function getFoodMenuItemsSearchQueryOptions(
  options?: Parameters<typeof client.food.menuItems.search.get>[0],
) {
  return {
    queryKey: getFoodMenuItemsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.menuItems.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.menuItems.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.menuItems.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodMenuItemsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.menuItems.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodMenuItemsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.menuItems.search.get({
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

export function getFoodMenuItemsSuggestQueryKey(
  options: Parameters<typeof client.food.menuItems.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/suggest', keyArgs] as const
}

export function getFoodMenuItemsSuggestQueryOptions(
  options: Parameters<typeof client.food.menuItems.suggest.get>[0],
) {
  return {
    queryKey: getFoodMenuItemsSuggestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.menuItems.suggest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.menuItems.suggest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodMenuItemsSuggestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.menuItems.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodMenuItemsSuggestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.menuItems.suggest.get({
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

export function getFoodMenuItemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
) {
  return ['food', '/food/menuItems/{id}', toValue(params)] as const
}

export function getFoodMenuItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: Parameters<ReturnType<typeof client.food.menuItems>['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodMenuItemsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .menuItems(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodMenuItemsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.menuItems>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFoodMenuItemsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .menuItems(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodMenuItemsIdNutritionLabelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/{id}/nutritionLabel', toValue(params), keyArgs] as const
}

export function getFoodMenuItemsIdNutritionLabelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodMenuItemsIdNutritionLabelQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .menuItems(toValue(params))
        .nutritionLabel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodMenuItemsIdNutritionLabelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodMenuItemsIdNutritionLabelQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .menuItems(toValue(params))
          .nutritionLabel.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodMenuItemsIdNutritionLabelPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/{id}/nutritionLabel.png', toValue(params), keyArgs] as const
}

export function getFoodMenuItemsIdNutritionLabelPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodMenuItemsIdNutritionLabelPngQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .menuItems(toValue(params))
        ['nutritionLabel.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.food.menuItems>['nutritionLabel.png']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodMenuItemsIdNutritionLabelPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodMenuItemsIdNutritionLabelPngQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .menuItems(toValue(params))
          ['nutritionLabel.png'].get({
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

export function getFoodMenuItemsIdNutritionWidgetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/menuItems/{id}/nutritionWidget', toValue(params), keyArgs] as const
}

export function getFoodMenuItemsIdNutritionWidgetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodMenuItemsIdNutritionWidgetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .menuItems(toValue(params))
        .nutritionWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodMenuItemsIdNutritionWidgetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodMenuItemsIdNutritionWidgetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .menuItems(toValue(params))
          .nutritionWidget.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodMenuItemsIdNutritionWidgetPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
) {
  return ['food', '/food/menuItems/{id}/nutritionWidget.png', toValue(params)] as const
}

export function getFoodMenuItemsIdNutritionWidgetPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: Parameters<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodMenuItemsIdNutritionWidgetPngQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .menuItems(toValue(params))
        ['nutritionWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.menuItems>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.food.menuItems>['nutritionWidget.png']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodMenuItemsIdNutritionWidgetPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodMenuItemsIdNutritionWidgetPngQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .menuItems(toValue(params))
          ['nutritionWidget.png'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getFoodProductsSearchQueryOptions(
  options?: Parameters<typeof client.food.products.search.get>[0],
) {
  return {
    queryKey: getFoodProductsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.products.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.products.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.products.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.products.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodProductsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.products.search.get({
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

export function getFoodProductsSuggestQueryKey(
  options: Parameters<typeof client.food.products.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/suggest', keyArgs] as const
}

export function getFoodProductsSuggestQueryOptions(
  options: Parameters<typeof client.food.products.suggest.get>[0],
) {
  return {
    queryKey: getFoodProductsSuggestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.products.suggest.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.products.suggest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.products.suggest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsSuggestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.products.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodProductsSuggestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.products.suggest.get({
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

export function getFoodProductsUpcUpcQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products.upc>[0]>,
) {
  return ['food', '/food/products/upc/{upc}', toValue(params)] as const
}

export function getFoodProductsUpcUpcQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products.upc>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products.upc>['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodProductsUpcUpcQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.products
        .upc(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.products.upc>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsUpcUpcQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products.upc>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFoodProductsUpcUpcQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.products
          .upc(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodProductsUpcUpcComparableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products.upc>[0]>,
) {
  return ['food', '/food/products/upc/{upc}/comparable', toValue(params)] as const
}

export function getFoodProductsUpcUpcComparableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products.upc>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products.upc>['comparable']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodProductsUpcUpcComparableQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.products
        .upc(toValue(params))
        .comparable.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.products.upc>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products.upc>['comparable']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsUpcUpcComparableQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodProductsUpcUpcComparableQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.products
          .upc(toValue(params))
          .comparable.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
) {
  return ['food', '/food/products/{id}', toValue(params)] as const
}

export function getFoodProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodProductsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .products(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.food.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFoodProductsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodProductsIdNutritionLabelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/{id}/nutritionLabel', toValue(params), keyArgs] as const
}

export function getFoodProductsIdNutritionLabelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodProductsIdNutritionLabelQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .products(toValue(params))
        .nutritionLabel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionLabel']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsIdNutritionLabelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodProductsIdNutritionLabelQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .products(toValue(params))
          .nutritionLabel.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodProductsIdNutritionLabelPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/{id}/nutritionLabel.png', toValue(params), keyArgs] as const
}

export function getFoodProductsIdNutritionLabelPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodProductsIdNutritionLabelPngQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .products(toValue(params))
        ['nutritionLabel.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.food.products>['nutritionLabel.png']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsIdNutritionLabelPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodProductsIdNutritionLabelPngQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .products(toValue(params))
          ['nutritionLabel.png'].get({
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

export function getFoodProductsIdNutritionWidgetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/products/{id}/nutritionWidget', toValue(params), keyArgs] as const
}

export function getFoodProductsIdNutritionWidgetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodProductsIdNutritionWidgetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .products(toValue(params))
        .nutritionWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.food.products>['nutritionWidget']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsIdNutritionWidgetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodProductsIdNutritionWidgetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .products(toValue(params))
          .nutritionWidget.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodProductsIdNutritionWidgetPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
) {
  return ['food', '/food/products/{id}/nutritionWidget.png', toValue(params)] as const
}

export function getFoodProductsIdNutritionWidgetPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: Parameters<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getFoodProductsIdNutritionWidgetPngQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food
        .products(toValue(params))
        ['nutritionWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.food.products>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.food.products>['nutritionWidget.png']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodProductsIdNutritionWidgetPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFoodProductsIdNutritionWidgetPngQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food
          .products(toValue(params))
          ['nutritionWidget.png'].get({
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

export function getFoodRestaurantsSearchQueryKey(
  options?: Parameters<typeof client.food.restaurants.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/restaurants/search', keyArgs] as const
}

export function getFoodRestaurantsSearchQueryOptions(
  options?: Parameters<typeof client.food.restaurants.search.get>[0],
) {
  return {
    queryKey: getFoodRestaurantsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.restaurants.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.restaurants.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.restaurants.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodRestaurantsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.restaurants.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodRestaurantsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.restaurants.search.get({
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

export function getFoodSearchQueryKey(options: Parameters<typeof client.food.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/search', keyArgs] as const
}

export function getFoodSearchQueryOptions(options: Parameters<typeof client.food.search.get>[0]) {
  return {
    queryKey: getFoodSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFoodSearch<
  TData = Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.food.search.get>>, { error: null }>['data'],
          ReturnType<typeof getFoodSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.search.get({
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

export function getFoodSiteSearchQueryKey(
  options: Parameters<typeof client.food.site.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/site/search', keyArgs] as const
}

export function getFoodSiteSearchQueryOptions(
  options: Parameters<typeof client.food.site.search.get>[0],
) {
  return {
    queryKey: getFoodSiteSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.site.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFoodSiteSearch<
  TData = Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.site.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.food.site.search.get>>, { error: null }>['data'],
          ReturnType<typeof getFoodSiteSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.site.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodSiteSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.site.search.get({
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

export function getFoodTriviaRandomQueryKey() {
  return ['food', '/food/trivia/random'] as const
}

export function getFoodTriviaRandomQueryOptions(
  options?: Parameters<typeof client.food.trivia.random.get>[0],
) {
  return {
    queryKey: getFoodTriviaRandomQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.trivia.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.trivia.random.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.trivia.random.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodTriviaRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.trivia.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodTriviaRandomQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.trivia.random.get({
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

export function getFoodVideosSearchQueryKey(
  options?: Parameters<typeof client.food.videos.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/videos/search', keyArgs] as const
}

export function getFoodVideosSearchQueryOptions(
  options?: Parameters<typeof client.food.videos.search.get>[0],
) {
  return {
    queryKey: getFoodVideosSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.videos.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.videos.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.videos.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodVideosSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.food.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodVideosSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.videos.search.get({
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

export function getFoodWineDescriptionQueryKey(
  options: Parameters<typeof client.food.wine.description.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/wine/description', keyArgs] as const
}

export function getFoodWineDescriptionQueryOptions(
  options: Parameters<typeof client.food.wine.description.get>[0],
) {
  return {
    queryKey: getFoodWineDescriptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.wine.description.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.wine.description.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.wine.description.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodWineDescriptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.description.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodWineDescriptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.wine.description.get({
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

export function getFoodWineDishesQueryKey(
  options: Parameters<typeof client.food.wine.dishes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/wine/dishes', keyArgs] as const
}

export function getFoodWineDishesQueryOptions(
  options: Parameters<typeof client.food.wine.dishes.get>[0],
) {
  return {
    queryKey: getFoodWineDishesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.wine.dishes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFoodWineDishes<
  TData = Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.food.wine.dishes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.food.wine.dishes.get>>, { error: null }>['data'],
          ReturnType<typeof getFoodWineDishesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.dishes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodWineDishesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.wine.dishes.get({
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

export function getFoodWinePairingQueryKey(
  options: Parameters<typeof client.food.wine.pairing.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/wine/pairing', keyArgs] as const
}

export function getFoodWinePairingQueryOptions(
  options: Parameters<typeof client.food.wine.pairing.get>[0],
) {
  return {
    queryKey: getFoodWinePairingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.wine.pairing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.wine.pairing.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.wine.pairing.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodWinePairingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.pairing.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodWinePairingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.wine.pairing.get({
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

export function getFoodWineRecommendationQueryKey(
  options: Parameters<typeof client.food.wine.recommendation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/wine/recommendation', keyArgs] as const
}

export function getFoodWineRecommendationQueryOptions(
  options: Parameters<typeof client.food.wine.recommendation.get>[0],
) {
  return {
    queryKey: getFoodWineRecommendationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.wine.recommendation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.food.wine.recommendation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.food.wine.recommendation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodWineRecommendationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.food.wine.recommendation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodWineRecommendationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.wine.recommendation.get({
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

export function getMealplannerGenerateQueryKey(
  options?: Parameters<typeof client.mealplanner.generate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mealplanner', '/mealplanner/generate', keyArgs] as const
}

export function getMealplannerGenerateQueryOptions(
  options?: Parameters<typeof client.mealplanner.generate.get>[0],
) {
  return {
    queryKey: getMealplannerGenerateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mealplanner.generate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.mealplanner.generate.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.mealplanner.generate.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMealplannerGenerateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mealplanner.generate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMealplannerGenerateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mealplanner.generate.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['day']>[0]>,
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
      const { data, error } = await client
        .mealplanner(toValue(params))
        .day(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['day']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mealplanner>['day']>['delete']
            >[1]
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
>(params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>) {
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
      const { data, error } = await client.mealplanner(toValue(params)).items.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['items']>[0]>,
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
      const { data, error } = await client
        .mealplanner(toValue(params))
        .items(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mealplanner>['items']>['delete']
            >[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mealplanner', '/mealplanner/{username}/shopping-list', toValue(params), keyArgs] as const
}

export function getMealplannerUsernameShoppingListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options: Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['get']>[0],
) {
  return {
    queryKey: computed(() => getMealplannerUsernameShoppingListQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mealplanner(toValue(params))
        ['shopping-list'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMealplannerUsernameShoppingListQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMealplannerUsernameShoppingListQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mealplanner(toValue(params))
          ['shopping-list'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>) {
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
        .mealplanner(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['items']>[0]
  >,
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
        .mealplanner(toValue(params))
        ['shopping-list'].items(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.mealplanner>['shopping-list']['items']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.mealplanner>['shopping-list']['items']
                >['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['shopping-list']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>[0]
  >,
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
        .mealplanner(toValue(params))
        ['shopping-list'](toValue(params2))(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['shopping-list']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.mealplanner>['shopping-list']>
                >['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options: Parameters<ReturnType<typeof client.mealplanner>['templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mealplanner', '/mealplanner/{username}/templates', toValue(params), keyArgs] as const
}

export function getMealplannerUsernameTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options: Parameters<ReturnType<typeof client.mealplanner>['templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getMealplannerUsernameTemplatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mealplanner(toValue(params))
        .templates.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mealplanner>['templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMealplannerUsernameTemplatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMealplannerUsernameTemplatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mealplanner(toValue(params))
          .templates.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>) {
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
      const { data, error } = await client
        .mealplanner(toValue(params))
        .templates.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['templates']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'mealplanner',
    '/mealplanner/{username}/templates/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMealplannerUsernameTemplatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['templates']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMealplannerUsernameTemplatesIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mealplanner(toValue(params))
        .templates(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['templates']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['templates']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMealplannerUsernameTemplatesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMealplannerUsernameTemplatesIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mealplanner(toValue(params))
          .templates(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['templates']>[0]>,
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
        .mealplanner(toValue(params))
        .templates(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['templates']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['week']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'mealplanner',
    '/mealplanner/{username}/week/{start-date}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMealplannerUsernameWeekStartDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['week']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMealplannerUsernameWeekStartDateQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mealplanner(toValue(params))
        .week(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.mealplanner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mealplanner>['week']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mealplanner>['week']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMealplannerUsernameWeekStartDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMealplannerUsernameWeekStartDateQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mealplanner(toValue(params))
          .week(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.analyze.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recipes.analyze.post>[0]
            options?: Parameters<typeof client.recipes.analyze.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getRecipesAutocompleteQueryOptions(
  options?: Parameters<typeof client.recipes.autocomplete.get>[0],
) {
  return {
    queryKey: getRecipesAutocompleteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.autocomplete.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.autocomplete.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.autocomplete.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesAutocompleteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.autocomplete.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesAutocompleteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.autocomplete.get({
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

export function getRecipesComplexSearchQueryKey(
  options?: Parameters<typeof client.recipes.complexSearch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/complexSearch', keyArgs] as const
}

export function getRecipesComplexSearchQueryOptions(
  options?: Parameters<typeof client.recipes.complexSearch.get>[0],
) {
  return {
    queryKey: getRecipesComplexSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.complexSearch.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.complexSearch.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.complexSearch.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesComplexSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.complexSearch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesComplexSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.complexSearch.get({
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

export function getRecipesConvertQueryKey(
  options: Parameters<typeof client.recipes.convert.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/convert', keyArgs] as const
}

export function getRecipesConvertQueryOptions(
  options: Parameters<typeof client.recipes.convert.get>[0],
) {
  return {
    queryKey: getRecipesConvertQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.convert.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipesConvert<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.convert.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recipes.convert.get>>, { error: null }>['data'],
          ReturnType<typeof getRecipesConvertQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.convert.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesConvertQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.convert.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.cuisine.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.recipes.cuisine.post>[0]
            options?: Parameters<typeof client.recipes.cuisine.post>[1]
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

export function getRecipesExtractQueryOptions(
  options: Parameters<typeof client.recipes.extract.get>[0],
) {
  return {
    queryKey: getRecipesExtractQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.extract.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipesExtract<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.extract.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recipes.extract.get>>, { error: null }>['data'],
          ReturnType<typeof getRecipesExtractQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.extract.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesExtractQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.extract.get({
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

export function getRecipesFindByIngredientsQueryKey(
  options?: Parameters<typeof client.recipes.findByIngredients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/findByIngredients', keyArgs] as const
}

export function getRecipesFindByIngredientsQueryOptions(
  options?: Parameters<typeof client.recipes.findByIngredients.get>[0],
) {
  return {
    queryKey: getRecipesFindByIngredientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.findByIngredients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.findByIngredients.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesFindByIngredientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.findByIngredients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesFindByIngredientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.findByIngredients.get({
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

export function getRecipesFindByNutrientsQueryKey(
  options?: Parameters<typeof client.recipes.findByNutrients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/findByNutrients', keyArgs] as const
}

export function getRecipesFindByNutrientsQueryOptions(
  options?: Parameters<typeof client.recipes.findByNutrients.get>[0],
) {
  return {
    queryKey: getRecipesFindByNutrientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.findByNutrients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.findByNutrients.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesFindByNutrientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.findByNutrients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesFindByNutrientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.findByNutrients.get({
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

export function getRecipesGuessNutritionQueryKey(
  options: Parameters<typeof client.recipes.guessNutrition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/guessNutrition', keyArgs] as const
}

export function getRecipesGuessNutritionQueryOptions(
  options: Parameters<typeof client.recipes.guessNutrition.get>[0],
) {
  return {
    queryKey: getRecipesGuessNutritionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.guessNutrition.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.guessNutrition.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesGuessNutritionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.guessNutrition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesGuessNutritionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.guessNutrition.get({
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

export function getRecipesInformationBulkQueryKey(
  options: Parameters<typeof client.recipes.informationBulk.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/informationBulk', keyArgs] as const
}

export function getRecipesInformationBulkQueryOptions(
  options: Parameters<typeof client.recipes.informationBulk.get>[0],
) {
  return {
    queryKey: getRecipesInformationBulkQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.informationBulk.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.informationBulk.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.informationBulk.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesInformationBulkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.informationBulk.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesInformationBulkQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.informationBulk.get({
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getRecipesQueriesAnalyzeQueryOptions(
  options: Parameters<typeof client.recipes.queries.analyze.get>[0],
) {
  return {
    queryKey: getRecipesQueriesAnalyzeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.queries.analyze.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.queries.analyze.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesQueriesAnalyzeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.queries.analyze.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesQueriesAnalyzeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.queries.analyze.get({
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

export function getRecipesQuickAnswerQueryKey(
  options: Parameters<typeof client.recipes.quickAnswer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/quickAnswer', keyArgs] as const
}

export function getRecipesQuickAnswerQueryOptions(
  options: Parameters<typeof client.recipes.quickAnswer.get>[0],
) {
  return {
    queryKey: getRecipesQuickAnswerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.quickAnswer.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recipes.quickAnswer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesQuickAnswerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.recipes.quickAnswer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesQuickAnswerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.quickAnswer.get({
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

export function getRecipesRandomQueryKey(
  options?: Parameters<typeof client.recipes.random.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/random', keyArgs] as const
}

export function getRecipesRandomQueryOptions(
  options?: Parameters<typeof client.recipes.random.get>[0],
) {
  return {
    queryKey: getRecipesRandomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recipes.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecipesRandom<
  TData = Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recipes.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.recipes.random.get>>, { error: null }>['data'],
          ReturnType<typeof getRecipesRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipes.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecipesRandomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recipes.random.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/analyzedInstructions', toValue(params), keyArgs] as const
}

export function getRecipesIdAnalyzedInstructionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdAnalyzedInstructionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .analyzedInstructions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['analyzedInstructions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdAnalyzedInstructionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdAnalyzedInstructionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .analyzedInstructions.get({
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

export function getRecipesIdCardQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['card']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/card', toValue(params), keyArgs] as const
}

export function getRecipesIdCardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['card']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdCardQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .card.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['card']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdCardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['card']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipesIdCardQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .card.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdEquipmentWidgetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/equipmentWidget', toValue(params), keyArgs] as const
}

export function getRecipesIdEquipmentWidgetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdEquipmentWidgetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .equipmentWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdEquipmentWidgetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdEquipmentWidgetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .equipmentWidget.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdEquipmentWidgetJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
) {
  return ['recipes', '/recipes/{id}/equipmentWidget.json', toValue(params)] as const
}

export function getRecipesIdEquipmentWidgetJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdEquipmentWidgetJsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['equipmentWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdEquipmentWidgetJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdEquipmentWidgetJsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['equipmentWidget.json'].get({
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

export function getRecipesIdEquipmentWidgetPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
) {
  return ['recipes', '/recipes/{id}/equipmentWidget.png', toValue(params)] as const
}

export function getRecipesIdEquipmentWidgetPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdEquipmentWidgetPngQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['equipmentWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['equipmentWidget.png']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdEquipmentWidgetPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdEquipmentWidgetPngQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['equipmentWidget.png'].get({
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

export function getRecipesIdInformationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['information']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/information', toValue(params), keyArgs] as const
}

export function getRecipesIdInformationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['information']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdInformationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .information.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['information']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdInformationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdInformationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .information.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdIngredientWidgetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/ingredientWidget', toValue(params), keyArgs] as const
}

export function getRecipesIdIngredientWidgetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdIngredientWidgetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .ingredientWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdIngredientWidgetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdIngredientWidgetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .ingredientWidget.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdIngredientWidgetJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
) {
  return ['recipes', '/recipes/{id}/ingredientWidget.json', toValue(params)] as const
}

export function getRecipesIdIngredientWidgetJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdIngredientWidgetJsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['ingredientWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdIngredientWidgetJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdIngredientWidgetJsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['ingredientWidget.json'].get({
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

export function getRecipesIdIngredientWidgetPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/ingredientWidget.png', toValue(params), keyArgs] as const
}

export function getRecipesIdIngredientWidgetPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdIngredientWidgetPngQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['ingredientWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['ingredientWidget.png']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdIngredientWidgetPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdIngredientWidgetPngQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['ingredientWidget.png'].get({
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

export function getRecipesIdNutritionLabelQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/nutritionLabel', toValue(params), keyArgs] as const
}

export function getRecipesIdNutritionLabelQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdNutritionLabelQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .nutritionLabel.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdNutritionLabelQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdNutritionLabelQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .nutritionLabel.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdNutritionLabelPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/nutritionLabel.png', toValue(params), keyArgs] as const
}

export function getRecipesIdNutritionLabelPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdNutritionLabelPngQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['nutritionLabel.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionLabel.png']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdNutritionLabelPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdNutritionLabelPngQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['nutritionLabel.png'].get({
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

export function getRecipesIdNutritionWidgetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/nutritionWidget', toValue(params), keyArgs] as const
}

export function getRecipesIdNutritionWidgetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdNutritionWidgetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .nutritionWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdNutritionWidgetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdNutritionWidgetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .nutritionWidget.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdNutritionWidgetJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
) {
  return ['recipes', '/recipes/{id}/nutritionWidget.json', toValue(params)] as const
}

export function getRecipesIdNutritionWidgetJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdNutritionWidgetJsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['nutritionWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdNutritionWidgetJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdNutritionWidgetJsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['nutritionWidget.json'].get({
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

export function getRecipesIdNutritionWidgetPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
) {
  return ['recipes', '/recipes/{id}/nutritionWidget.png', toValue(params)] as const
}

export function getRecipesIdNutritionWidgetPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdNutritionWidgetPngQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['nutritionWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['nutritionWidget.png']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdNutritionWidgetPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdNutritionWidgetPngQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['nutritionWidget.png'].get({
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

export function getRecipesIdPriceBreakdownWidgetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/priceBreakdownWidget', toValue(params), keyArgs] as const
}

export function getRecipesIdPriceBreakdownWidgetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdPriceBreakdownWidgetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .priceBreakdownWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdPriceBreakdownWidgetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdPriceBreakdownWidgetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .priceBreakdownWidget.get({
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

export function getRecipesIdPriceBreakdownWidgetJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
) {
  return ['recipes', '/recipes/{id}/priceBreakdownWidget.json', toValue(params)] as const
}

export function getRecipesIdPriceBreakdownWidgetJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdPriceBreakdownWidgetJsonQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['priceBreakdownWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.json']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdPriceBreakdownWidgetJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdPriceBreakdownWidgetJsonQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['priceBreakdownWidget.json'].get({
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

export function getRecipesIdPriceBreakdownWidgetPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
) {
  return ['recipes', '/recipes/{id}/priceBreakdownWidget.png', toValue(params)] as const
}

export function getRecipesIdPriceBreakdownWidgetPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdPriceBreakdownWidgetPngQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['priceBreakdownWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.recipes>['priceBreakdownWidget.png']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdPriceBreakdownWidgetPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdPriceBreakdownWidgetPngQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['priceBreakdownWidget.png'].get({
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

export function getRecipesIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/similar', toValue(params), keyArgs] as const
}

export function getRecipesIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipesIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
) {
  return ['recipes', '/recipes/{id}/summary', toValue(params)] as const
}

export function getRecipesIdSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdSummaryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['summary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.recipes>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRecipesIdSummaryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .summary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdTasteWidgetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/tasteWidget', toValue(params), keyArgs] as const
}

export function getRecipesIdTasteWidgetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdTasteWidgetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        .tasteWidget.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdTasteWidgetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdTasteWidgetQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          .tasteWidget.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdTasteWidgetJsonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/tasteWidget.json', toValue(params), keyArgs] as const
}

export function getRecipesIdTasteWidgetJsonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdTasteWidgetJsonQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['tasteWidget.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.json']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdTasteWidgetJsonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdTasteWidgetJsonQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['tasteWidget.json'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecipesIdTasteWidgetPngQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recipes', '/recipes/{id}/tasteWidget.png', toValue(params), keyArgs] as const
}

export function getRecipesIdTasteWidgetPngQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: Parameters<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>[0],
) {
  return {
    queryKey: computed(() => getRecipesIdTasteWidgetPngQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .recipes(toValue(params))
        ['tasteWidget.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.recipes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.recipes>['tasteWidget.png']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecipesIdTasteWidgetPngQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRecipesIdTasteWidgetPngQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .recipes(toValue(params))
          ['tasteWidget.png'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.connect.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.connect.post>[0]
            options?: Parameters<typeof client.users.connect.post>[1]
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
