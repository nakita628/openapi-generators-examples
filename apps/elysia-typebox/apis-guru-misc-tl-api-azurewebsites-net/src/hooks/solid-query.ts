import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPutApiArticleMutationKey() {
  return ['api', '/api/Article', 'PUT'] as const
}

export function getPutApiArticleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Article.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Article.put>[0]
      options?: Parameters<typeof client.api.Article.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiArticleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Article.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiArticle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Article.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.Article.put>[0]
            options?: Parameters<typeof client.api.Article.put>[1]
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
    const mutationDefaults = getPutApiArticleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiArticleMutationKey() {
  return ['api', '/api/Article', 'POST'] as const
}

export function getPostApiArticleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Article.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Article.post>[0]
      options?: Parameters<typeof client.api.Article.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiArticleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Article.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiArticle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Article.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.Article.post>[0]
            options?: Parameters<typeof client.api.Article.post>[1]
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
    const mutationDefaults = getPostApiArticleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiArticleMutationKey() {
  return ['api', '/api/Article', 'DELETE'] as const
}

export function getDeleteApiArticleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Article.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Article.delete>[0]
      options?: Parameters<typeof client.api.Article.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiArticleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Article.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiArticle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Article.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.Article.delete>[0]
            options?: Parameters<typeof client.api.Article.delete>[1]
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
    const mutationDefaults = getDeleteApiArticleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiArticleArticleGymDetailsMutationKey() {
  return ['api', '/api/Article/ArticleGymDetails', 'PUT'] as const
}

export function getPutApiArticleArticleGymDetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Article.ArticleGymDetails.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Article.ArticleGymDetails.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.Article.ArticleGymDetails.put>[0]
      options?: Parameters<typeof client.api.Article.ArticleGymDetails.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiArticleArticleGymDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Article.ArticleGymDetails.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiArticleArticleGymDetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Article.ArticleGymDetails.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Article.ArticleGymDetails.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.Article.ArticleGymDetails.put>[0]
            options?: Parameters<typeof client.api.Article.ArticleGymDetails.put>[1]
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
    const mutationDefaults = getPutApiArticleArticleGymDetailsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiArticleGetAddonsQueryKey(
  options?: Parameters<typeof client.api.Article.GetAddons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Article/GetAddons', keyArgs] as const
}

export function getApiArticleGetAddonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Article.GetAddons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.GetAddons.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Article.GetAddons.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Article.GetAddons.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticleGetAddonsQueryKey>
  >({
    queryKey: getApiArticleGetAddonsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Article.GetAddons.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticleGetAddons<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Article.GetAddons.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.GetAddons.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Article.GetAddons.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticleGetAddonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Article.GetAddons.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticleGetAddonsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticleGymArticleArticleIdGymIdQueryKey(
  params: Parameters<typeof client.api.Article.GymArticle>[0],
  params2: Parameters<ReturnType<typeof client.api.Article.GymArticle>>[0],
) {
  return ['api', '/api/Article/GymArticle/{articleId}/{gymId}', params, params2] as const
}

export function getApiArticleGymArticleArticleIdGymIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Article.GymArticle>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.Article.GymArticle>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Article.GymArticle>[0],
  params2: Parameters<ReturnType<typeof client.api.Article.GymArticle>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.Article.GymArticle>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Article.GymArticle>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticleGymArticleArticleIdGymIdQueryKey>
  >({
    queryKey: getApiArticleGymArticleArticleIdGymIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Article.GymArticle(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticleGymArticleArticleIdGymId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.Article.GymArticle>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.Article.GymArticle>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Article.GymArticle>[0],
  params2: () => Parameters<ReturnType<typeof client.api.Article.GymArticle>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.Article.GymArticle>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticleGymArticleArticleIdGymIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.Article.GymArticle>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiArticleGymArticleArticleIdGymIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiArticleMeasureUnitMutationKey() {
  return ['api', '/api/Article/MeasureUnit', 'POST'] as const
}

export function getPostApiArticleMeasureUnitMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.MeasureUnit.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Article.MeasureUnit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.Article.MeasureUnit.post>[0]
      options?: Parameters<typeof client.api.Article.MeasureUnit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiArticleMeasureUnitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Article.MeasureUnit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiArticleMeasureUnit<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.MeasureUnit.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Article.MeasureUnit.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.Article.MeasureUnit.post>[0]
            options?: Parameters<typeof client.api.Article.MeasureUnit.post>[1]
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
    const mutationDefaults = getPostApiArticleMeasureUnitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiArticleMeasureUnitsQueryKey(
  options?: Parameters<typeof client.api.Article.MeasureUnits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Article/MeasureUnits', keyArgs] as const
}

export function getApiArticleMeasureUnitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Article.MeasureUnits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.MeasureUnits.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Article.MeasureUnits.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Article.MeasureUnits.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticleMeasureUnitsQueryKey>
  >({
    queryKey: getApiArticleMeasureUnitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Article.MeasureUnits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticleMeasureUnits<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Article.MeasureUnits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.MeasureUnits.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Article.MeasureUnits.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticleMeasureUnitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Article.MeasureUnits.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticleMeasureUnitsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticleRevenueAccountsQueryKey() {
  return ['api', '/api/Article/RevenueAccounts'] as const
}

export function getApiArticleRevenueAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Article.RevenueAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Article.RevenueAccounts.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.Article.RevenueAccounts.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Article.RevenueAccounts.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticleRevenueAccountsQueryKey>
  >({
    queryKey: getApiArticleRevenueAccountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Article.RevenueAccounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticleRevenueAccounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Article.RevenueAccounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.Article.RevenueAccounts.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Article.RevenueAccounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticleRevenueAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Article.RevenueAccounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticleRevenueAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiArticleSearchQueryKey(
  options?: Parameters<typeof client.api.Article.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Article/Search', keyArgs] as const
}

export function getApiArticleSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Article.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.Search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Article.Search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Article.Search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticleSearchQueryKey>
  >({
    queryKey: getApiArticleSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Article.Search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticleSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Article.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.Search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Article.Search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticleSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Article.Search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiArticleSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiArticleUpdateStatusMutationKey() {
  return ['api', '/api/Article/UpdateStatus', 'PUT'] as const
}

export function getPutApiArticleUpdateStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.UpdateStatus.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Article.UpdateStatus.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Article.UpdateStatus.put>[0]
      options?: Parameters<typeof client.api.Article.UpdateStatus.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiArticleUpdateStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Article.UpdateStatus.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiArticleUpdateStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Article.UpdateStatus.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Article.UpdateStatus.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.Article.UpdateStatus.put>[0]
            options?: Parameters<typeof client.api.Article.UpdateStatus.put>[1]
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
    const mutationDefaults = getPutApiArticleUpdateStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiArticleArticleIDQueryKey(params: Parameters<typeof client.api.Article>[0]) {
  return ['api', '/api/Article/{articleID}', params] as const
}

export function getApiArticleArticleIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Article>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Article>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.Article>[0],
  options?: Parameters<ReturnType<typeof client.api.Article>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.Article>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArticleArticleIDQueryKey>
  >({
    queryKey: getApiArticleArticleIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Article(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiArticleArticleID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Article>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.Article>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.Article>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Article>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiArticleArticleIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Article>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiArticleArticleIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAuthLoginMutationKey() {
  return ['api', '/api/Auth/login', 'POST'] as const
}

export function getPostApiAuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Auth.login.post>[0]
      options?: Parameters<typeof client.api.Auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Auth.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.Auth.login.post>[0]
            options?: Parameters<typeof client.api.Auth.login.post>[1]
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
    const mutationDefaults = getPostApiAuthLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGymGymIDQueryKey(params: Parameters<typeof client.api.Gym>[0]) {
  return ['api', '/api/Gym/{gymID}', params] as const
}

export function getApiGymGymIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Gym>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Gym>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.Gym>[0],
  options?: Parameters<ReturnType<typeof client.api.Gym>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.api.Gym>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGymGymIDQueryKey>
  >({
    queryKey: getApiGymGymIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .Gym(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGymGymID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.Gym>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.Gym>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.Gym>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.Gym>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGymGymIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.Gym>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGymGymIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiMembershipQueryKey() {
  return ['api', '/api/Membership'] as const
}

export function getApiMembershipQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Membership.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Membership.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Membership.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Membership.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiMembershipQueryKey>
  >({
    queryKey: getApiMembershipQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Membership.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiMembership<
  TData = Extract<Awaited<ReturnType<typeof client.api.Membership.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Membership.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Membership.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiMembershipQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Membership.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiMembershipQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiMembershipMutationKey() {
  return ['api', '/api/Membership', 'POST'] as const
}

export function getPostApiMembershipMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Membership.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Membership.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Membership.post>[0]
      options?: Parameters<typeof client.api.Membership.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiMembershipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Membership.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiMembership<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Membership.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Membership.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.Membership.post>[0]
            options?: Parameters<typeof client.api.Membership.post>[1]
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
    const mutationDefaults = getPostApiMembershipMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPackageQueryKey(options?: Parameters<typeof client.api.Package.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Package', keyArgs] as const
}

export function getApiPackageQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Package.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Package.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Package.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPackageQueryKey>
  >({
    queryKey: getApiPackageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Package.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPackage<
  TData = Extract<Awaited<ReturnType<typeof client.api.Package.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Package.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPackageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Package.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPackageQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiPackageMutationKey() {
  return ['api', '/api/Package', 'PUT'] as const
}

export function getPutApiPackageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Package.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Package.put>[0]
      options?: Parameters<typeof client.api.Package.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Package.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiPackage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Package.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.Package.put>[0]
            options?: Parameters<typeof client.api.Package.put>[1]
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
    const mutationDefaults = getPutApiPackageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiPackageMutationKey() {
  return ['api', '/api/Package', 'POST'] as const
}

export function getPostApiPackageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Package.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.Package.post>[0]
      options?: Parameters<typeof client.api.Package.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Package.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPackage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Package.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.Package.post>[0]
            options?: Parameters<typeof client.api.Package.post>[1]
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
    const mutationDefaults = getPostApiPackageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiPackageMutationKey() {
  return ['api', '/api/Package', 'DELETE'] as const
}

export function getDeleteApiPackageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.Package.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Package.delete>[0]
      options?: Parameters<typeof client.api.Package.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Package.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiPackage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.Package.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.Package.delete>[0]
            options?: Parameters<typeof client.api.Package.delete>[1]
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
    const mutationDefaults = getDeleteApiPackageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiPackageSearchQueryKey(
  options?: Parameters<typeof client.api.Package.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Package/Search', keyArgs] as const
}

export function getApiPackageSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Package.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.Search.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Package.Search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Package.Search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPackageSearchQueryKey>
  >({
    queryKey: getApiPackageSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Package.Search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPackageSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.Package.Search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.Search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Package.Search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPackageSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Package.Search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPackageSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiPackageUpdateStatusMutationKey() {
  return ['api', '/api/Package/UpdateStatus', 'PUT'] as const
}

export function getPutApiPackageUpdateStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.UpdateStatus.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.Package.UpdateStatus.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.Package.UpdateStatus.put>[0]
      options?: Parameters<typeof client.api.Package.UpdateStatus.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPackageUpdateStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.Package.UpdateStatus.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiPackageUpdateStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.api.Package.UpdateStatus.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.Package.UpdateStatus.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.Package.UpdateStatus.put>[0]
            options?: Parameters<typeof client.api.Package.UpdateStatus.put>[1]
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
    const mutationDefaults = getPutApiPackageUpdateStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiStatusQueryKey(options?: Parameters<typeof client.api.Status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/Status', keyArgs] as const
}

export function getApiStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiStatusQueryKey>
  >({
    queryKey: getApiStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiStatus<
  TData = Extract<Awaited<ReturnType<typeof client.api.Status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTestQueryKey() {
  return ['api', '/api/Test'] as const
}

export function getApiTestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.Test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Test.get>>['error'], null>,
>(options?: Parameters<typeof client.api.Test.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.Test.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTestQueryKey>
  >({
    queryKey: getApiTestQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.Test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTest<
  TData = Extract<Awaited<ReturnType<typeof client.api.Test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.Test.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.Test.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.Test.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTestQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiUserQueryKey() {
  return ['api', '/api/User'] as const
}

export function getApiUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.get>>['error'], null>,
>(options?: Parameters<typeof client.api.User.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserQueryKey>
  >({
    queryKey: getApiUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.User.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.User.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.User.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiUserRegisterUserMutationKey() {
  return ['api', '/api/User/registerUser', 'POST'] as const
}

export function getPostApiUserRegisterUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.registerUser.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.User.registerUser.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.User.registerUser.post>[0]
      options?: Parameters<typeof client.api.User.registerUser.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserRegisterUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.User.registerUser.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiUserRegisterUser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.registerUser.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.User.registerUser.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.User.registerUser.post>[0]
            options?: Parameters<typeof client.api.User.registerUser.post>[1]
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
    const mutationDefaults = getPostApiUserRegisterUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiUserUpdateuserMutationKey() {
  return ['api', '/api/User/updateuser', 'PUT'] as const
}

export function getPutApiUserUpdateuserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.updateuser.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.User.updateuser.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.User.updateuser.put>[0]
      options?: Parameters<typeof client.api.User.updateuser.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiUserUpdateuserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.User.updateuser.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiUserUpdateuser<
  TError = Exclude<Awaited<ReturnType<typeof client.api.User.updateuser.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.User.updateuser.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.User.updateuser.put>[0]
            options?: Parameters<typeof client.api.User.updateuser.put>[1]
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
    const mutationDefaults = getPutApiUserUpdateuserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
