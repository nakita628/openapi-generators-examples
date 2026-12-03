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

export function getPatchV1AgeRatingDeclarationsIdMutationKey() {
  return ['v1', '/v1/ageRatingDeclarations/{id}', 'PATCH'] as const
}

export function getPatchV1AgeRatingDeclarationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.ageRatingDeclarations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AgeRatingDeclarationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .ageRatingDeclarations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AgeRatingDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ageRatingDeclarations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[1]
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
  const mutationDefaults = getPatchV1AgeRatingDeclarationsIdMutationOptions<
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

export function getV1AppCategoriesQueryKey(
  options?: Parameters<typeof client.v1.appCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories', keyArgs] as const
}

export function getV1AppCategoriesQueryOptions(
  options?: Parameters<typeof client.v1.appCategories.get>[0],
) {
  return {
    queryKey: getV1AppCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.appCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppCategories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AppCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.appCategories.get({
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

export function getV1AppCategoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}', toValue(params), keyArgs] as const
}

export function getV1AppCategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppCategoriesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appCategories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppCategoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppCategoriesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appCategories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppCategoriesIdParentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}/parent', toValue(params), keyArgs] as const
}

export function getV1AppCategoriesIdParentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppCategoriesIdParentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appCategories(toValue(params))
        .parent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppCategoriesIdParent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppCategoriesIdParentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppCategoriesIdParentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appCategories(toValue(params))
          .parent.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppCategoriesIdSubcategoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}/subcategories', toValue(params), keyArgs] as const
}

export function getV1AppCategoriesIdSubcategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppCategoriesIdSubcategoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appCategories(toValue(params))
        .subcategories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppCategoriesIdSubcategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appCategories>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppCategoriesIdSubcategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppCategoriesIdSubcategoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appCategories(toValue(params))
          .subcategories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppEncryptionDeclarationsQueryKey(
  options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations', keyArgs] as const
}

export function getV1AppEncryptionDeclarationsQueryOptions(
  options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0],
) {
  return {
    queryKey: getV1AppEncryptionDeclarationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.appEncryptionDeclarations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppEncryptionDeclarations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppEncryptionDeclarationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppEncryptionDeclarationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.appEncryptionDeclarations.get({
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

export function getV1AppEncryptionDeclarationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appEncryptionDeclarations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations/{id}', toValue(params), keyArgs] as const
}

export function getV1AppEncryptionDeclarationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appEncryptionDeclarations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppEncryptionDeclarationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appEncryptionDeclarations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppEncryptionDeclarationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appEncryptionDeclarations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppEncryptionDeclarationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppEncryptionDeclarationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appEncryptionDeclarations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppEncryptionDeclarationsIdAppQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appEncryptionDeclarations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations/{id}/app', toValue(params), keyArgs] as const
}

export function getV1AppEncryptionDeclarationsIdAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appEncryptionDeclarations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppEncryptionDeclarationsIdAppQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appEncryptionDeclarations(toValue(params))
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppEncryptionDeclarationsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appEncryptionDeclarations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppEncryptionDeclarationsIdAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppEncryptionDeclarationsIdAppQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appEncryptionDeclarations(toValue(params))
          .app.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/appEncryptionDeclarations/{id}/relationships/builds', 'POST'] as const
}

export function getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appEncryptionDeclarations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appEncryptionDeclarations(toValue(params))
        .relationships.builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppEncryptionDeclarationsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appEncryptionDeclarations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.appEncryptionDeclarations
                >['relationships']['builds']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v1.appEncryptionDeclarations
              >['relationships']['builds']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v1.appEncryptionDeclarations
              >['relationships']['builds']['post']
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
  const mutationDefaults = getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsMutationOptions<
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

export function getPostV1AppInfoLocalizationsMutationKey() {
  return ['v1', '/v1/appInfoLocalizations', 'POST'] as const
}

export function getPostV1AppInfoLocalizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appInfoLocalizations.post>[0]
      options?: Parameters<typeof client.v1.appInfoLocalizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppInfoLocalizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appInfoLocalizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppInfoLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appInfoLocalizations.post>[0]
            options?: Parameters<typeof client.v1.appInfoLocalizations.post>[1]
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
  const mutationDefaults = getPostV1AppInfoLocalizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppInfoLocalizationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfoLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfoLocalizations/{id}', toValue(params), keyArgs] as const
}

export function getV1AppInfoLocalizationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfoLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfoLocalizationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfoLocalizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfoLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfoLocalizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfoLocalizationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppInfoLocalizationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfoLocalizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppInfoLocalizationsIdMutationKey() {
  return ['v1', '/v1/appInfoLocalizations/{id}', 'DELETE'] as const
}

export function getDeleteV1AppInfoLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfoLocalizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppInfoLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appInfoLocalizations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppInfoLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfoLocalizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppInfoLocalizationsIdMutationOptions<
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

export function getPatchV1AppInfoLocalizationsIdMutationKey() {
  return ['v1', '/v1/appInfoLocalizations/{id}', 'PATCH'] as const
}

export function getPatchV1AppInfoLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfoLocalizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppInfoLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appInfoLocalizations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppInfoLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfoLocalizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppInfoLocalizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppInfosIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppInfosIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AppInfosIdMutationKey() {
  return ['v1', '/v1/appInfos/{id}', 'PATCH'] as const
}

export function getPatchV1AppInfosIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppInfosIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appInfos(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppInfosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppInfosIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppInfosIdAgeRatingDeclarationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/ageRatingDeclaration', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdAgeRatingDeclarationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdAgeRatingDeclarationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .ageRatingDeclaration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosIdAgeRatingDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdAgeRatingDeclarationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppInfosIdAgeRatingDeclarationQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .ageRatingDeclaration.get({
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

export function getV1AppInfosIdAppInfoLocalizationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/appInfoLocalizations', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdAppInfoLocalizationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdAppInfoLocalizationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .appInfoLocalizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosIdAppInfoLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdAppInfoLocalizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppInfosIdAppInfoLocalizationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .appInfoLocalizations.get({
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

export function getV1AppInfosIdPrimaryCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primaryCategory', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdPrimaryCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdPrimaryCategoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .primaryCategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosIdPrimaryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdPrimaryCategoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppInfosIdPrimaryCategoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .primaryCategory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppInfosIdPrimarySubcategoryOneQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primarySubcategoryOne', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdPrimarySubcategoryOneQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdPrimarySubcategoryOneQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .primarySubcategoryOne.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosIdPrimarySubcategoryOne<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdPrimarySubcategoryOneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppInfosIdPrimarySubcategoryOneQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .primarySubcategoryOne.get({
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

export function getV1AppInfosIdPrimarySubcategoryTwoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primarySubcategoryTwo', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdPrimarySubcategoryTwoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdPrimarySubcategoryTwoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .primarySubcategoryTwo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosIdPrimarySubcategoryTwo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdPrimarySubcategoryTwoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppInfosIdPrimarySubcategoryTwoQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .primarySubcategoryTwo.get({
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

export function getV1AppInfosIdSecondaryCategoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondaryCategory', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdSecondaryCategoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdSecondaryCategoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .secondaryCategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosIdSecondaryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdSecondaryCategoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppInfosIdSecondaryCategoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .secondaryCategory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppInfosIdSecondarySubcategoryOneQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondarySubcategoryOne', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdSecondarySubcategoryOneQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdSecondarySubcategoryOneQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .secondarySubcategoryOne.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosIdSecondarySubcategoryOne<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdSecondarySubcategoryOneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppInfosIdSecondarySubcategoryOneQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .secondarySubcategoryOne.get({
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

export function getV1AppInfosIdSecondarySubcategoryTwoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondarySubcategoryTwo', toValue(params), keyArgs] as const
}

export function getV1AppInfosIdSecondarySubcategoryTwoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppInfosIdSecondarySubcategoryTwoQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appInfos(toValue(params))
        .secondarySubcategoryTwo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppInfosIdSecondarySubcategoryTwo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appInfos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppInfosIdSecondarySubcategoryTwoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppInfosIdSecondarySubcategoryTwoQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appInfos(toValue(params))
          .secondarySubcategoryTwo.get({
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

export function getPostV1AppPreOrdersMutationKey() {
  return ['v1', '/v1/appPreOrders', 'POST'] as const
}

export function getPostV1AppPreOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appPreOrders.post>[0]
      options?: Parameters<typeof client.v1.appPreOrders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppPreOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppPreOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appPreOrders.post>[0]
            options?: Parameters<typeof client.v1.appPreOrders.post>[1]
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
  const mutationDefaults = getPostV1AppPreOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppPreOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreOrders/{id}', toValue(params), keyArgs] as const
}

export function getV1AppPreOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreOrders>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPreOrdersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPreOrders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPreOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreOrders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPreOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPreOrdersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPreOrders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppPreOrdersIdMutationKey() {
  return ['v1', '/v1/appPreOrders/{id}', 'DELETE'] as const
}

export function getDeleteV1AppPreOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreOrders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppPreOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreOrders(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppPreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreOrders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppPreOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AppPreOrdersIdMutationKey() {
  return ['v1', '/v1/appPreOrders/{id}', 'PATCH'] as const
}

export function getPatchV1AppPreOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreOrders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppPreOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreOrders(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppPreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreOrders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppPreOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AppPreviewSetsMutationKey() {
  return ['v1', '/v1/appPreviewSets', 'POST'] as const
}

export function getPostV1AppPreviewSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appPreviewSets.post>[0]
      options?: Parameters<typeof client.v1.appPreviewSets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppPreviewSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviewSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppPreviewSets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appPreviewSets.post>[0]
            options?: Parameters<typeof client.v1.appPreviewSets.post>[1]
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
  const mutationDefaults = getPostV1AppPreviewSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppPreviewSetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviewSets/{id}', toValue(params), keyArgs] as const
}

export function getV1AppPreviewSetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPreviewSetsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPreviewSets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPreviewSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPreviewSetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPreviewSetsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPreviewSets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppPreviewSetsIdMutationKey() {
  return ['v1', '/v1/appPreviewSets/{id}', 'DELETE'] as const
}

export function getDeleteV1AppPreviewSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppPreviewSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviewSets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppPreviewSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppPreviewSetsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppPreviewSetsIdAppPreviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviewSets/{id}/appPreviews', toValue(params), keyArgs] as const
}

export function getV1AppPreviewSetsIdAppPreviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPreviewSetsIdAppPreviewsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPreviewSets(toValue(params))
        .appPreviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPreviewSetsIdAppPreviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPreviewSetsIdAppPreviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPreviewSetsIdAppPreviewsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPreviewSets(toValue(params))
          .appPreviews.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appPreviewSets/{id}/relationships/appPreviews',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPreviewSets(toValue(params))
        .relationships.appPreviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPreviewSetsIdRelationshipsAppPreviews<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPreviewSets(toValue(params))
          .relationships.appPreviews.get({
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

export function getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsMutationKey() {
  return ['v1', '/v1/appPreviewSets/{id}/relationships/appPreviews', 'PATCH'] as const
}

export function getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appPreviewSets(toValue(params))
        .relationships.appPreviews.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppPreviewSetsIdRelationshipsAppPreviews<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviewSets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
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
  const mutationDefaults = getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsMutationOptions<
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

export function getPostV1AppPreviewsMutationKey() {
  return ['v1', '/v1/appPreviews', 'POST'] as const
}

export function getPostV1AppPreviewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appPreviews.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appPreviews.post>[0]
      options?: Parameters<typeof client.v1.appPreviews.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppPreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppPreviews<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.appPreviews.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appPreviews.post>[0]
            options?: Parameters<typeof client.v1.appPreviews.post>[1]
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
  const mutationDefaults = getPostV1AppPreviewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppPreviewsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviews>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviews/{id}', toValue(params), keyArgs] as const
}

export function getV1AppPreviewsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviews>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPreviewsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPreviews(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPreviewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviews>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPreviewsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPreviewsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPreviews(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppPreviewsIdMutationKey() {
  return ['v1', '/v1/appPreviews/{id}', 'DELETE'] as const
}

export function getDeleteV1AppPreviewsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviews>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppPreviewsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviews(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppPreviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviews>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppPreviewsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AppPreviewsIdMutationKey() {
  return ['v1', '/v1/appPreviews/{id}', 'PATCH'] as const
}

export function getPatchV1AppPreviewsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviews>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppPreviewsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviews(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppPreviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPreviews>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppPreviewsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppPricePointsQueryKey(
  options?: Parameters<typeof client.v1.appPricePoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints', keyArgs] as const
}

export function getV1AppPricePointsQueryOptions(
  options?: Parameters<typeof client.v1.appPricePoints.get>[0],
) {
  return {
    queryKey: getV1AppPricePointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.appPricePoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPricePoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.appPricePoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appPricePoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.appPricePoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPricePointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appPricePoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppPricePointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.appPricePoints.get({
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

export function getV1AppPricePointsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPricePoints>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints/{id}', toValue(params), keyArgs] as const
}

export function getV1AppPricePointsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPricePoints>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPricePointsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPricePoints(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPricePointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPricePoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPricePointsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPricePointsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPricePoints(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppPricePointsIdTerritoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPricePoints>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints/{id}/territory', toValue(params), keyArgs] as const
}

export function getV1AppPricePointsIdTerritoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPricePoints>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPricePointsIdTerritoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPricePoints(toValue(params))
        .territory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPricePointsIdTerritory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPricePoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPricePointsIdTerritoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPricePointsIdTerritoryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPricePoints(toValue(params))
          .territory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppPriceTiersQueryKey(
  options?: Parameters<typeof client.v1.appPriceTiers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers', keyArgs] as const
}

export function getV1AppPriceTiersQueryOptions(
  options?: Parameters<typeof client.v1.appPriceTiers.get>[0],
) {
  return {
    queryKey: getV1AppPriceTiersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.appPriceTiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPriceTiers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AppPriceTiersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appPriceTiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppPriceTiersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.appPriceTiers.get({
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

export function getV1AppPriceTiersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPriceTiers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers/{id}', toValue(params), keyArgs] as const
}

export function getV1AppPriceTiersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPriceTiers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPriceTiersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPriceTiers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPriceTiersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPriceTiers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPriceTiersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPriceTiersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPriceTiers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppPriceTiersIdPricePointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPriceTiers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers/{id}/pricePoints', toValue(params), keyArgs] as const
}

export function getV1AppPriceTiersIdPricePointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPriceTiers>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPriceTiersIdPricePointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPriceTiers(toValue(params))
        .pricePoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPriceTiersIdPricePoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPriceTiers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPriceTiersIdPricePointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPriceTiersIdPricePointsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPriceTiers(toValue(params))
          .pricePoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppPricesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPrices>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPrices/{id}', toValue(params), keyArgs] as const
}

export function getV1AppPricesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPrices>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppPricesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appPrices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppPricesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appPrices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppPricesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppPricesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appPrices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppScreenshotSetsMutationKey() {
  return ['v1', '/v1/appScreenshotSets', 'POST'] as const
}

export function getPostV1AppScreenshotSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appScreenshotSets.post>[0]
      options?: Parameters<typeof client.v1.appScreenshotSets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppScreenshotSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshotSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppScreenshotSets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appScreenshotSets.post>[0]
            options?: Parameters<typeof client.v1.appScreenshotSets.post>[1]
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
  const mutationDefaults = getPostV1AppScreenshotSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppScreenshotSetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshotSets/{id}', toValue(params), keyArgs] as const
}

export function getV1AppScreenshotSetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppScreenshotSetsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appScreenshotSets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppScreenshotSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppScreenshotSetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppScreenshotSetsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appScreenshotSets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppScreenshotSetsIdMutationKey() {
  return ['v1', '/v1/appScreenshotSets/{id}', 'DELETE'] as const
}

export function getDeleteV1AppScreenshotSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppScreenshotSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appScreenshotSets(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppScreenshotSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppScreenshotSetsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppScreenshotSetsIdAppScreenshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshotSets/{id}/appScreenshots', toValue(params), keyArgs] as const
}

export function getV1AppScreenshotSetsIdAppScreenshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppScreenshotSetsIdAppScreenshotsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appScreenshotSets(toValue(params))
        .appScreenshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppScreenshotSetsIdAppScreenshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppScreenshotSetsIdAppScreenshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppScreenshotSetsIdAppScreenshotsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appScreenshotSets(toValue(params))
          .appScreenshots.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appScreenshotSets/{id}/relationships/appScreenshots',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appScreenshotSets(toValue(params))
        .relationships.appScreenshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppScreenshotSetsIdRelationshipsAppScreenshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.appScreenshotSets
                >['relationships']['appScreenshots']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.appScreenshotSets
                >['relationships']['appScreenshots']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appScreenshotSets(toValue(params))
          .relationships.appScreenshots.get({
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

export function getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsMutationKey() {
  return ['v1', '/v1/appScreenshotSets/{id}/relationships/appScreenshots', 'PATCH'] as const
}

export function getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appScreenshotSets(toValue(params))
        .relationships.appScreenshots.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppScreenshotSetsIdRelationshipsAppScreenshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshotSets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.appScreenshotSets
                >['relationships']['appScreenshots']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v1.appScreenshotSets
              >['relationships']['appScreenshots']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v1.appScreenshotSets
              >['relationships']['appScreenshots']['patch']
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
  const mutationDefaults = getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsMutationOptions<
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

export function getPostV1AppScreenshotsMutationKey() {
  return ['v1', '/v1/appScreenshots', 'POST'] as const
}

export function getPostV1AppScreenshotsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appScreenshots.post>[0]
      options?: Parameters<typeof client.v1.appScreenshots.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppScreenshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppScreenshots<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appScreenshots.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appScreenshots.post>[0]
            options?: Parameters<typeof client.v1.appScreenshots.post>[1]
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
  const mutationDefaults = getPostV1AppScreenshotsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppScreenshotsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshots/{id}', toValue(params), keyArgs] as const
}

export function getV1AppScreenshotsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshots>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppScreenshotsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appScreenshots(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppScreenshotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshots>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppScreenshotsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppScreenshotsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appScreenshots(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppScreenshotsIdMutationKey() {
  return ['v1', '/v1/appScreenshots/{id}', 'DELETE'] as const
}

export function getDeleteV1AppScreenshotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppScreenshotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshots(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppScreenshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppScreenshotsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1AppScreenshotsIdMutationKey() {
  return ['v1', '/v1/appScreenshots/{id}', 'PATCH'] as const
}

export function getPatchV1AppScreenshotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshots>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppScreenshotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshots(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppScreenshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appScreenshots>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppScreenshotsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1AppStoreReviewAttachmentsMutationKey() {
  return ['v1', '/v1/appStoreReviewAttachments', 'POST'] as const
}

export function getPostV1AppStoreReviewAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreReviewAttachments.post>[0]
      options?: Parameters<typeof client.v1.appStoreReviewAttachments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreReviewAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreReviewAttachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreReviewAttachments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appStoreReviewAttachments.post>[0]
            options?: Parameters<typeof client.v1.appStoreReviewAttachments.post>[1]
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
  const mutationDefaults = getPostV1AppStoreReviewAttachmentsMutationOptions<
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

export function getV1AppStoreReviewAttachmentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewAttachments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreReviewAttachments/{id}', toValue(params), keyArgs] as const
}

export function getV1AppStoreReviewAttachmentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewAttachments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreReviewAttachmentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreReviewAttachments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreReviewAttachmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewAttachments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreReviewAttachmentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppStoreReviewAttachmentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreReviewAttachments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppStoreReviewAttachmentsIdMutationKey() {
  return ['v1', '/v1/appStoreReviewAttachments/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreReviewAttachmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewAttachments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreReviewAttachmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreReviewAttachments(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreReviewAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewAttachments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']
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
  const mutationDefaults = getDeleteV1AppStoreReviewAttachmentsIdMutationOptions<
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

export function getPatchV1AppStoreReviewAttachmentsIdMutationKey() {
  return ['v1', '/v1/appStoreReviewAttachments/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreReviewAttachmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewAttachments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreReviewAttachmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreReviewAttachments(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreReviewAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewAttachments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppStoreReviewAttachmentsIdMutationOptions<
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

export function getPostV1AppStoreReviewDetailsMutationKey() {
  return ['v1', '/v1/appStoreReviewDetails', 'POST'] as const
}

export function getPostV1AppStoreReviewDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreReviewDetails.post>[0]
      options?: Parameters<typeof client.v1.appStoreReviewDetails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreReviewDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreReviewDetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreReviewDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appStoreReviewDetails.post>[0]
            options?: Parameters<typeof client.v1.appStoreReviewDetails.post>[1]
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
  const mutationDefaults = getPostV1AppStoreReviewDetailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppStoreReviewDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreReviewDetails/{id}', toValue(params), keyArgs] as const
}

export function getV1AppStoreReviewDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreReviewDetailsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreReviewDetails(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreReviewDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewDetails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreReviewDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppStoreReviewDetailsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreReviewDetails(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AppStoreReviewDetailsIdMutationKey() {
  return ['v1', '/v1/appStoreReviewDetails/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreReviewDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewDetails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreReviewDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreReviewDetails(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewDetails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppStoreReviewDetailsIdMutationOptions<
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

export function getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewDetails>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appStoreReviewDetails/{id}/appStoreReviewAttachments',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewDetails>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreReviewDetails(toValue(params))
        .appStoreReviewAttachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreReviewDetailsIdAppStoreReviewAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreReviewDetails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.appStoreReviewDetails
                >['appStoreReviewAttachments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.appStoreReviewDetails
                >['appStoreReviewAttachments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreReviewDetails(toValue(params))
          .appStoreReviewAttachments.get({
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

export function getPostV1AppStoreVersionLocalizationsMutationKey() {
  return ['v1', '/v1/appStoreVersionLocalizations', 'POST'] as const
}

export function getPostV1AppStoreVersionLocalizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreVersionLocalizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersionLocalizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreVersionLocalizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[0]
            options?: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[1]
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
  const mutationDefaults = getPostV1AppStoreVersionLocalizationsMutationOptions<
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

export function getV1AppStoreVersionLocalizationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', toValue(params), keyArgs] as const
}

export function getV1AppStoreVersionLocalizationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreVersionLocalizationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionLocalizationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppStoreVersionLocalizationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppStoreVersionLocalizationsIdMutationKey() {
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreVersionLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreVersionLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreVersionLocalizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']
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
  const mutationDefaults = getDeleteV1AppStoreVersionLocalizationsIdMutationOptions<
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

export function getPatchV1AppStoreVersionLocalizationsIdMutationKey() {
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreVersionLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreVersionLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreVersionLocalizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']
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
  const mutationDefaults = getPatchV1AppStoreVersionLocalizationsIdMutationOptions<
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

export function getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appStoreVersionLocalizations/{id}/appPreviewSets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(toValue(params))
        .appPreviewSets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionLocalizationsIdAppPreviewSets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(toValue(params))
          .appPreviewSets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appStoreVersionLocalizations/{id}/appScreenshotSets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(toValue(params))
        .appScreenshotSets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionLocalizationsIdAppScreenshotSets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionLocalizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.appStoreVersionLocalizations
                >['appScreenshotSets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.appStoreVersionLocalizations
                >['appScreenshotSets']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(toValue(params))
          .appScreenshotSets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AppStoreVersionPhasedReleasesMutationKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases', 'POST'] as const
}

export function getPostV1AppStoreVersionPhasedReleasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreVersionPhasedReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersionPhasedReleases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreVersionPhasedReleases<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[0]
            options?: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[1]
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
  const mutationDefaults = getPostV1AppStoreVersionPhasedReleasesMutationOptions<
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

export function getDeleteV1AppStoreVersionPhasedReleasesIdMutationKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreVersionPhasedReleasesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreVersionPhasedReleasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionPhasedReleases(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreVersionPhasedReleasesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']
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
  const mutationDefaults = getDeleteV1AppStoreVersionPhasedReleasesIdMutationOptions<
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

export function getPatchV1AppStoreVersionPhasedReleasesIdMutationKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreVersionPhasedReleasesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreVersionPhasedReleasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionPhasedReleases(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreVersionPhasedReleasesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']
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
  const mutationDefaults = getPatchV1AppStoreVersionPhasedReleasesIdMutationOptions<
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

export function getPostV1AppStoreVersionSubmissionsMutationKey() {
  return ['v1', '/v1/appStoreVersionSubmissions', 'POST'] as const
}

export function getPostV1AppStoreVersionSubmissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreVersionSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersionSubmissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreVersionSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[0]
            options?: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[1]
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
  const mutationDefaults = getPostV1AppStoreVersionSubmissionsMutationOptions<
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

export function getDeleteV1AppStoreVersionSubmissionsIdMutationKey() {
  return ['v1', '/v1/appStoreVersionSubmissions/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreVersionSubmissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionSubmissions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreVersionSubmissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionSubmissions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreVersionSubmissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersionSubmissions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']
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
  const mutationDefaults = getDeleteV1AppStoreVersionSubmissionsIdMutationOptions<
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

export function getPostV1AppStoreVersionsMutationKey() {
  return ['v1', '/v1/appStoreVersions', 'POST'] as const
}

export function getPostV1AppStoreVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreVersions.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.appStoreVersions.post>[0]
            options?: Parameters<typeof client.v1.appStoreVersions.post>[1]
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
  const mutationDefaults = getPostV1AppStoreVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}', toValue(params), keyArgs] as const
}

export function getV1AppStoreVersionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreVersionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppStoreVersionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppStoreVersionsIdMutationKey() {
  return ['v1', '/v1/appStoreVersions/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreVersionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreVersionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[1]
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
  const mutationDefaults = getDeleteV1AppStoreVersionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1AppStoreVersionsIdMutationKey() {
  return ['v1', '/v1/appStoreVersions/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreVersionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreVersionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppStoreVersionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/ageRatingDeclaration', toValue(params), keyArgs] as const
}

export function getV1AppStoreVersionsIdAgeRatingDeclarationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .ageRatingDeclaration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdAgeRatingDeclaration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .ageRatingDeclaration.get({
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

export function getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreReviewDetail', toValue(params), keyArgs] as const
}

export function getV1AppStoreVersionsIdAppStoreReviewDetailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .appStoreReviewDetail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdAppStoreReviewDetail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .appStoreReviewDetail.get({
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

export function getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appStoreVersions/{id}/appStoreVersionLocalizations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .appStoreVersionLocalizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdAppStoreVersionLocalizations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .appStoreVersionLocalizations.get({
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

export function getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appStoreVersions/{id}/appStoreVersionPhasedRelease',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .appStoreVersionPhasedRelease.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdAppStoreVersionPhasedRelease<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .appStoreVersionPhasedRelease.get({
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

export function getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appStoreVersions/{id}/appStoreVersionSubmission',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .appStoreVersionSubmission.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdAppStoreVersionSubmission<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .appStoreVersionSubmission.get({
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

export function getV1AppStoreVersionsIdBuildQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/build', toValue(params), keyArgs] as const
}

export function getV1AppStoreVersionsIdBuildQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreVersionsIdBuildQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdBuildQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppStoreVersionsIdBuildQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .build.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdIdfaDeclarationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/idfaDeclaration', toValue(params), keyArgs] as const
}

export function getV1AppStoreVersionsIdIdfaDeclarationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreVersionsIdIdfaDeclarationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .idfaDeclaration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdIdfaDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdIdfaDeclarationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionsIdIdfaDeclarationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .idfaDeclaration.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdRelationshipsBuildQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
) {
  return ['v1', '/v1/appStoreVersions/{id}/relationships/build', toValue(params)] as const
}

export function getV1AppStoreVersionsIdRelationshipsBuildQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreVersionsIdRelationshipsBuildQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .relationships.build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdRelationshipsBuild<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdRelationshipsBuildQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppStoreVersionsIdRelationshipsBuildQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .relationships.build.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AppStoreVersionsIdRelationshipsBuildMutationKey() {
  return ['v1', '/v1/appStoreVersions/{id}/relationships/build', 'PATCH'] as const
}

export function getPatchV1AppStoreVersionsIdRelationshipsBuildMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreVersionsIdRelationshipsBuildMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .relationships.build.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreVersionsIdRelationshipsBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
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
  const mutationDefaults = getPatchV1AppStoreVersionsIdRelationshipsBuildMutationOptions<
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

export function getV1AppStoreVersionsIdRoutingAppCoverageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/routingAppCoverage', toValue(params), keyArgs] as const
}

export function getV1AppStoreVersionsIdRoutingAppCoverageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1AppStoreVersionsIdRoutingAppCoverageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .appStoreVersions(toValue(params))
        .routingAppCoverage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppStoreVersionsIdRoutingAppCoverage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.appStoreVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppStoreVersionsIdRoutingAppCoverageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1AppStoreVersionsIdRoutingAppCoverageQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .appStoreVersions(toValue(params))
          .routingAppCoverage.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsQueryKey(options?: Parameters<typeof client.v1.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps', keyArgs] as const
}

export function getV1AppsQueryOptions(options?: Parameters<typeof client.v1.apps.get>[0]) {
  return {
    queryKey: getV1AppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Apps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
          ReturnType<typeof getV1AppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.apps.get({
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

export function getV1AppsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}', toValue(params), keyArgs] as const
}

export function getV1AppsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1AppsIdMutationKey() {
  return ['v1', '/v1/apps/{id}', 'PATCH'] as const
}

export function getPatchV1AppsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.apps>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['patch']>[1]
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
  const mutationDefaults = getPatchV1AppsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppsIdAppInfosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/appInfos', toValue(params), keyArgs] as const
}

export function getV1AppsIdAppInfosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdAppInfosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .appInfos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdAppInfos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdAppInfosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdAppInfosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .appInfos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdAppStoreVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/appStoreVersions', toValue(params), keyArgs] as const
}

export function getV1AppsIdAppStoreVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdAppStoreVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .appStoreVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdAppStoreVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdAppStoreVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdAppStoreVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .appStoreVersions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdAvailableTerritoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/availableTerritories', toValue(params), keyArgs] as const
}

export function getV1AppsIdAvailableTerritoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdAvailableTerritoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .availableTerritories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdAvailableTerritories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdAvailableTerritoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdAvailableTerritoriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .availableTerritories.get({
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

export function getV1AppsIdBetaAppLocalizationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaAppLocalizations', toValue(params), keyArgs] as const
}

export function getV1AppsIdBetaAppLocalizationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdBetaAppLocalizationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .betaAppLocalizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdBetaAppLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdBetaAppLocalizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdBetaAppLocalizationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .betaAppLocalizations.get({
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

export function getV1AppsIdBetaAppReviewDetailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaAppReviewDetail', toValue(params), keyArgs] as const
}

export function getV1AppsIdBetaAppReviewDetailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdBetaAppReviewDetailQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .betaAppReviewDetail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdBetaAppReviewDetail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdBetaAppReviewDetailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdBetaAppReviewDetailQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .betaAppReviewDetail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdBetaGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaGroups', toValue(params), keyArgs] as const
}

export function getV1AppsIdBetaGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdBetaGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .betaGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdBetaGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdBetaGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdBetaGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .betaGroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdBetaLicenseAgreementQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaLicenseAgreement', toValue(params), keyArgs] as const
}

export function getV1AppsIdBetaLicenseAgreementQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdBetaLicenseAgreementQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .betaLicenseAgreement.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdBetaLicenseAgreement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdBetaLicenseAgreementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdBetaLicenseAgreementQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .betaLicenseAgreement.get({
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

export function getV1AppsIdBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/builds', toValue(params), keyArgs] as const
}

export function getV1AppsIdBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .builds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdEndUserLicenseAgreementQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/endUserLicenseAgreement', toValue(params), keyArgs] as const
}

export function getV1AppsIdEndUserLicenseAgreementQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdEndUserLicenseAgreementQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .endUserLicenseAgreement.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdEndUserLicenseAgreement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdEndUserLicenseAgreementQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdEndUserLicenseAgreementQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .endUserLicenseAgreement.get({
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

export function getV1AppsIdGameCenterEnabledVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/gameCenterEnabledVersions', toValue(params), keyArgs] as const
}

export function getV1AppsIdGameCenterEnabledVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdGameCenterEnabledVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .gameCenterEnabledVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdGameCenterEnabledVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdGameCenterEnabledVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdGameCenterEnabledVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .gameCenterEnabledVersions.get({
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

export function getV1AppsIdInAppPurchasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/inAppPurchases', toValue(params), keyArgs] as const
}

export function getV1AppsIdInAppPurchasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdInAppPurchasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .inAppPurchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdInAppPurchases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdInAppPurchasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdInAppPurchasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .inAppPurchases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdPerfPowerMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/perfPowerMetrics', toValue(params), keyArgs] as const
}

export function getV1AppsIdPerfPowerMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdPerfPowerMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .perfPowerMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdPerfPowerMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdPerfPowerMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdPerfPowerMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .perfPowerMetrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdPreOrderQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/preOrder', toValue(params), keyArgs] as const
}

export function getV1AppsIdPreOrderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdPreOrderQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .preOrder.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdPreOrder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdPreOrderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdPreOrderQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .preOrder.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdPreReleaseVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/preReleaseVersions', toValue(params), keyArgs] as const
}

export function getV1AppsIdPreReleaseVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdPreReleaseVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .preReleaseVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdPreReleaseVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdPreReleaseVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdPreReleaseVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .preReleaseVersions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AppsIdPricesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/prices', toValue(params), keyArgs] as const
}

export function getV1AppsIdPricesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AppsIdPricesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .prices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AppsIdPrices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AppsIdPricesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AppsIdPricesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .apps(toValue(params))
          .prices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1AppsIdRelationshipsBetaTestersMutationKey() {
  return ['v1', '/v1/apps/{id}/relationships/betaTesters', 'DELETE'] as const
}

export function getDeleteV1AppsIdRelationshipsBetaTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsIdRelationshipsBetaTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(toValue(params))
        .relationships.betaTesters.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.apps>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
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
  const mutationDefaults = getDeleteV1AppsIdRelationshipsBetaTestersMutationOptions<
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

export function getV1BetaAppLocalizationsQueryKey(
  options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations', keyArgs] as const
}

export function getV1BetaAppLocalizationsQueryOptions(
  options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0],
) {
  return {
    queryKey: getV1BetaAppLocalizationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.betaAppLocalizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppLocalizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppLocalizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BetaAppLocalizationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.betaAppLocalizations.get({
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

export function getPostV1BetaAppLocalizationsMutationKey() {
  return ['v1', '/v1/betaAppLocalizations', 'POST'] as const
}

export function getPostV1BetaAppLocalizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaAppLocalizations.post>[0]
      options?: Parameters<typeof client.v1.betaAppLocalizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaAppLocalizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaAppLocalizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaAppLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.betaAppLocalizations.post>[0]
            options?: Parameters<typeof client.v1.betaAppLocalizations.post>[1]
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
  const mutationDefaults = getPostV1BetaAppLocalizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaAppLocalizationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations/{id}', toValue(params), keyArgs] as const
}

export function getV1BetaAppLocalizationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaAppLocalizationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaAppLocalizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppLocalizationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaAppLocalizationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaAppLocalizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1BetaAppLocalizationsIdMutationKey() {
  return ['v1', '/v1/betaAppLocalizations/{id}', 'DELETE'] as const
}

export function getDeleteV1BetaAppLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaAppLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaAppLocalizations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaAppLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BetaAppLocalizationsIdMutationOptions<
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

export function getPatchV1BetaAppLocalizationsIdMutationKey() {
  return ['v1', '/v1/betaAppLocalizations/{id}', 'PATCH'] as const
}

export function getPatchV1BetaAppLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaAppLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaAppLocalizations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaAppLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[1]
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
  const mutationDefaults = getPatchV1BetaAppLocalizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BetaAppLocalizationsIdAppQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations/{id}/app', toValue(params), keyArgs] as const
}

export function getV1BetaAppLocalizationsIdAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaAppLocalizationsIdAppQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaAppLocalizations(toValue(params))
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppLocalizationsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppLocalizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppLocalizationsIdAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaAppLocalizationsIdAppQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaAppLocalizations(toValue(params))
          .app.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaAppReviewDetailsQueryKey(
  options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails', keyArgs] as const
}

export function getV1BetaAppReviewDetailsQueryOptions(
  options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0],
) {
  return {
    queryKey: getV1BetaAppReviewDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.betaAppReviewDetails.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppReviewDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppReviewDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BetaAppReviewDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.betaAppReviewDetails.get({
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

export function getV1BetaAppReviewDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails/{id}', toValue(params), keyArgs] as const
}

export function getV1BetaAppReviewDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaAppReviewDetailsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaAppReviewDetails(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppReviewDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewDetails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppReviewDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaAppReviewDetailsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaAppReviewDetails(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1BetaAppReviewDetailsIdMutationKey() {
  return ['v1', '/v1/betaAppReviewDetails/{id}', 'PATCH'] as const
}

export function getPatchV1BetaAppReviewDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewDetails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaAppReviewDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaAppReviewDetails(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaAppReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewDetails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[1]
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
  const mutationDefaults = getPatchV1BetaAppReviewDetailsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BetaAppReviewDetailsIdAppQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails/{id}/app', toValue(params), keyArgs] as const
}

export function getV1BetaAppReviewDetailsIdAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaAppReviewDetailsIdAppQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaAppReviewDetails(toValue(params))
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppReviewDetailsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewDetails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppReviewDetailsIdAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaAppReviewDetailsIdAppQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaAppReviewDetails(toValue(params))
          .app.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaAppReviewSubmissionsQueryKey(
  options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions', keyArgs] as const
}

export function getV1BetaAppReviewSubmissionsQueryOptions(
  options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0],
) {
  return {
    queryKey: getV1BetaAppReviewSubmissionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.betaAppReviewSubmissions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppReviewSubmissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppReviewSubmissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BetaAppReviewSubmissionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.betaAppReviewSubmissions.get({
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

export function getPostV1BetaAppReviewSubmissionsMutationKey() {
  return ['v1', '/v1/betaAppReviewSubmissions', 'POST'] as const
}

export function getPostV1BetaAppReviewSubmissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[0]
      options?: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaAppReviewSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaAppReviewSubmissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaAppReviewSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[0]
            options?: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[1]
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
  const mutationDefaults = getPostV1BetaAppReviewSubmissionsMutationOptions<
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

export function getV1BetaAppReviewSubmissionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions/{id}', toValue(params), keyArgs] as const
}

export function getV1BetaAppReviewSubmissionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaAppReviewSubmissionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaAppReviewSubmissions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppReviewSubmissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewSubmissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppReviewSubmissionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaAppReviewSubmissionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaAppReviewSubmissions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaAppReviewSubmissionsIdBuildQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions/{id}/build', toValue(params), keyArgs] as const
}

export function getV1BetaAppReviewSubmissionsIdBuildQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewSubmissions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaAppReviewSubmissionsIdBuildQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaAppReviewSubmissions(toValue(params))
        .build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaAppReviewSubmissionsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaAppReviewSubmissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaAppReviewSubmissionsIdBuildQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaAppReviewSubmissionsIdBuildQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaAppReviewSubmissions(toValue(params))
          .build.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaBuildLocalizationsQueryKey(
  options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations', keyArgs] as const
}

export function getV1BetaBuildLocalizationsQueryOptions(
  options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0],
) {
  return {
    queryKey: getV1BetaBuildLocalizationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.betaBuildLocalizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaBuildLocalizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaBuildLocalizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BetaBuildLocalizationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.betaBuildLocalizations.get({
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

export function getPostV1BetaBuildLocalizationsMutationKey() {
  return ['v1', '/v1/betaBuildLocalizations', 'POST'] as const
}

export function getPostV1BetaBuildLocalizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaBuildLocalizations.post>[0]
      options?: Parameters<typeof client.v1.betaBuildLocalizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaBuildLocalizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaBuildLocalizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaBuildLocalizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.betaBuildLocalizations.post>[0]
            options?: Parameters<typeof client.v1.betaBuildLocalizations.post>[1]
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
  const mutationDefaults = getPostV1BetaBuildLocalizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaBuildLocalizationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations/{id}', toValue(params), keyArgs] as const
}

export function getV1BetaBuildLocalizationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaBuildLocalizationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaBuildLocalizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaBuildLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaBuildLocalizationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaBuildLocalizationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaBuildLocalizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1BetaBuildLocalizationsIdMutationKey() {
  return ['v1', '/v1/betaBuildLocalizations/{id}', 'DELETE'] as const
}

export function getDeleteV1BetaBuildLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaBuildLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaBuildLocalizations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaBuildLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BetaBuildLocalizationsIdMutationOptions<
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

export function getPatchV1BetaBuildLocalizationsIdMutationKey() {
  return ['v1', '/v1/betaBuildLocalizations/{id}', 'PATCH'] as const
}

export function getPatchV1BetaBuildLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaBuildLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaBuildLocalizations(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaBuildLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[1]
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
  const mutationDefaults = getPatchV1BetaBuildLocalizationsIdMutationOptions<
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

export function getV1BetaBuildLocalizationsIdBuildQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations/{id}/build', toValue(params), keyArgs] as const
}

export function getV1BetaBuildLocalizationsIdBuildQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaBuildLocalizationsIdBuildQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaBuildLocalizations(toValue(params))
        .build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaBuildLocalizationsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaBuildLocalizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaBuildLocalizationsIdBuildQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaBuildLocalizationsIdBuildQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaBuildLocalizations(toValue(params))
          .build.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaGroupsQueryKey(options?: Parameters<typeof client.v1.betaGroups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups', keyArgs] as const
}

export function getV1BetaGroupsQueryOptions(
  options?: Parameters<typeof client.v1.betaGroups.get>[0],
) {
  return {
    queryKey: getV1BetaGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.betaGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaGroups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BetaGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BetaGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.betaGroups.get({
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

export function getPostV1BetaGroupsMutationKey() {
  return ['v1', '/v1/betaGroups', 'POST'] as const
}

export function getPostV1BetaGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.betaGroups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaGroups.post>[0]
      options?: Parameters<typeof client.v1.betaGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.betaGroups.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.betaGroups.post>[0]
            options?: Parameters<typeof client.v1.betaGroups.post>[1]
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
  const mutationDefaults = getPostV1BetaGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}', toValue(params), keyArgs] as const
}

export function getV1BetaGroupsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaGroupsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaGroupsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaGroupsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaGroups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1BetaGroupsIdMutationKey() {
  return ['v1', '/v1/betaGroups/{id}', 'DELETE'] as const
}

export function getDeleteV1BetaGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaGroups(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BetaGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1BetaGroupsIdMutationKey() {
  return ['v1', '/v1/betaGroups/{id}', 'PATCH'] as const
}

export function getPatchV1BetaGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaGroups(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[1]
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
  const mutationDefaults = getPatchV1BetaGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdAppQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/app', toValue(params), keyArgs] as const
}

export function getV1BetaGroupsIdAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaGroupsIdAppQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaGroupsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaGroupsIdAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaGroupsIdAppQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaGroups(toValue(params))
          .app.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdBetaTestersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/betaTesters', toValue(params), keyArgs] as const
}

export function getV1BetaGroupsIdBetaTestersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaGroupsIdBetaTestersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .betaTesters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaGroupsIdBetaTesters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaGroupsIdBetaTestersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaGroupsIdBetaTestersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaGroups(toValue(params))
          .betaTesters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/builds', toValue(params), keyArgs] as const
}

export function getV1BetaGroupsIdBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaGroupsIdBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaGroupsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaGroupsIdBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaGroupsIdBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaGroups(toValue(params))
          .builds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdRelationshipsBetaTestersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', toValue(params), keyArgs] as const
}

export function getV1BetaGroupsIdRelationshipsBetaTestersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1BetaGroupsIdRelationshipsBetaTestersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .relationships.betaTesters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaGroupsIdRelationshipsBetaTesters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaGroupsIdRelationshipsBetaTestersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1BetaGroupsIdRelationshipsBetaTestersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaGroups(toValue(params))
          .relationships.betaTesters.get({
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

export function getPostV1BetaGroupsIdRelationshipsBetaTestersMutationKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', 'POST'] as const
}

export function getPostV1BetaGroupsIdRelationshipsBetaTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaGroupsIdRelationshipsBetaTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .relationships.betaTesters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaGroupsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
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
  const mutationDefaults = getPostV1BetaGroupsIdRelationshipsBetaTestersMutationOptions<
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

export function getDeleteV1BetaGroupsIdRelationshipsBetaTestersMutationKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', 'DELETE'] as const
}

export function getDeleteV1BetaGroupsIdRelationshipsBetaTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaGroupsIdRelationshipsBetaTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .relationships.betaTesters.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaGroupsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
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
  const mutationDefaults = getDeleteV1BetaGroupsIdRelationshipsBetaTestersMutationOptions<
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

export function getV1BetaGroupsIdRelationshipsBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', toValue(params), keyArgs] as const
}

export function getV1BetaGroupsIdRelationshipsBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1BetaGroupsIdRelationshipsBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .relationships.builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaGroupsIdRelationshipsBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaGroupsIdRelationshipsBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaGroupsIdRelationshipsBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaGroups(toValue(params))
          .relationships.builds.get({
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

export function getPostV1BetaGroupsIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', 'POST'] as const
}

export function getPostV1BetaGroupsIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaGroupsIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .relationships.builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaGroupsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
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
  const mutationDefaults = getPostV1BetaGroupsIdRelationshipsBuildsMutationOptions<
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

export function getDeleteV1BetaGroupsIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', 'DELETE'] as const
}

export function getDeleteV1BetaGroupsIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaGroupsIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaGroups(toValue(params))
        .relationships.builds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaGroupsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaGroups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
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
  const mutationDefaults = getDeleteV1BetaGroupsIdRelationshipsBuildsMutationOptions<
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

export function getV1BetaLicenseAgreementsQueryKey(
  options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements', keyArgs] as const
}

export function getV1BetaLicenseAgreementsQueryOptions(
  options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0],
) {
  return {
    queryKey: getV1BetaLicenseAgreementsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.betaLicenseAgreements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaLicenseAgreements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaLicenseAgreementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BetaLicenseAgreementsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.betaLicenseAgreements.get({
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

export function getV1BetaLicenseAgreementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaLicenseAgreements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements/{id}', toValue(params), keyArgs] as const
}

export function getV1BetaLicenseAgreementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaLicenseAgreements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaLicenseAgreementsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaLicenseAgreements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaLicenseAgreementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaLicenseAgreements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaLicenseAgreementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaLicenseAgreementsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaLicenseAgreements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1BetaLicenseAgreementsIdMutationKey() {
  return ['v1', '/v1/betaLicenseAgreements/{id}', 'PATCH'] as const
}

export function getPatchV1BetaLicenseAgreementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaLicenseAgreements>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaLicenseAgreementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaLicenseAgreements(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaLicenseAgreements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[1]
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
  const mutationDefaults = getPatchV1BetaLicenseAgreementsIdMutationOptions<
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

export function getV1BetaLicenseAgreementsIdAppQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaLicenseAgreements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements/{id}/app', toValue(params), keyArgs] as const
}

export function getV1BetaLicenseAgreementsIdAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaLicenseAgreements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaLicenseAgreementsIdAppQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaLicenseAgreements(toValue(params))
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaLicenseAgreementsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaLicenseAgreements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaLicenseAgreementsIdAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaLicenseAgreementsIdAppQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaLicenseAgreements(toValue(params))
          .app.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1BetaTesterInvitationsMutationKey() {
  return ['v1', '/v1/betaTesterInvitations', 'POST'] as const
}

export function getPostV1BetaTesterInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaTesterInvitations.post>[0]
      options?: Parameters<typeof client.v1.betaTesterInvitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaTesterInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaTesterInvitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaTesterInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.betaTesterInvitations.post>[0]
            options?: Parameters<typeof client.v1.betaTesterInvitations.post>[1]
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
  const mutationDefaults = getPostV1BetaTesterInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaTestersQueryKey(
  options?: Parameters<typeof client.v1.betaTesters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters', keyArgs] as const
}

export function getV1BetaTestersQueryOptions(
  options?: Parameters<typeof client.v1.betaTesters.get>[0],
) {
  return {
    queryKey: getV1BetaTestersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.betaTesters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaTesters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BetaTestersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaTesters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BetaTestersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.betaTesters.get({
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

export function getPostV1BetaTestersMutationKey() {
  return ['v1', '/v1/betaTesters', 'POST'] as const
}

export function getPostV1BetaTestersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.betaTesters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaTesters.post>[0]
      options?: Parameters<typeof client.v1.betaTesters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaTesters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaTesters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.betaTesters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.betaTesters.post>[0]
            options?: Parameters<typeof client.v1.betaTesters.post>[1]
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
  const mutationDefaults = getPostV1BetaTestersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaTestersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}', toValue(params), keyArgs] as const
}

export function getV1BetaTestersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaTestersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaTestersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaTestersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaTestersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaTesters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1BetaTestersIdMutationKey() {
  return ['v1', '/v1/betaTesters/{id}', 'DELETE'] as const
}

export function getDeleteV1BetaTestersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaTestersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaTesters(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaTestersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BetaTestersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaTestersIdAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/apps', toValue(params), keyArgs] as const
}

export function getV1BetaTestersIdAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaTestersIdAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .apps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaTestersIdApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaTestersIdAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaTestersIdAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaTesters(toValue(params))
          .apps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaTestersIdBetaGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/betaGroups', toValue(params), keyArgs] as const
}

export function getV1BetaTestersIdBetaGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaTestersIdBetaGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .betaGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaTestersIdBetaGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaTestersIdBetaGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaTestersIdBetaGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaTesters(toValue(params))
          .betaGroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaTestersIdBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/builds', toValue(params), keyArgs] as const
}

export function getV1BetaTestersIdBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaTestersIdBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaTestersIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaTestersIdBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaTestersIdBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaTesters(toValue(params))
          .builds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BetaTestersIdRelationshipsAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/apps', toValue(params), keyArgs] as const
}

export function getV1BetaTestersIdRelationshipsAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BetaTestersIdRelationshipsAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .relationships.apps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaTestersIdRelationshipsApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaTestersIdRelationshipsAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BetaTestersIdRelationshipsAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaTesters(toValue(params))
          .relationships.apps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1BetaTestersIdRelationshipsAppsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/apps', 'DELETE'] as const
}

export function getDeleteV1BetaTestersIdRelationshipsAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaTestersIdRelationshipsAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .relationships.apps.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaTestersIdRelationshipsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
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
  const mutationDefaults = getDeleteV1BetaTestersIdRelationshipsAppsMutationOptions<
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

export function getV1BetaTestersIdRelationshipsBetaGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', toValue(params), keyArgs] as const
}

export function getV1BetaTestersIdRelationshipsBetaGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1BetaTestersIdRelationshipsBetaGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .relationships.betaGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaTestersIdRelationshipsBetaGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaTestersIdRelationshipsBetaGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1BetaTestersIdRelationshipsBetaGroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaTesters(toValue(params))
          .relationships.betaGroups.get({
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

export function getPostV1BetaTestersIdRelationshipsBetaGroupsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', 'POST'] as const
}

export function getPostV1BetaTestersIdRelationshipsBetaGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaTestersIdRelationshipsBetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .relationships.betaGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaTestersIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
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
  const mutationDefaults = getPostV1BetaTestersIdRelationshipsBetaGroupsMutationOptions<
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

export function getDeleteV1BetaTestersIdRelationshipsBetaGroupsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', 'DELETE'] as const
}

export function getDeleteV1BetaTestersIdRelationshipsBetaGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaTestersIdRelationshipsBetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .relationships.betaGroups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaTestersIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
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
  const mutationDefaults = getDeleteV1BetaTestersIdRelationshipsBetaGroupsMutationOptions<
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

export function getV1BetaTestersIdRelationshipsBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', toValue(params), keyArgs] as const
}

export function getV1BetaTestersIdRelationshipsBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1BetaTestersIdRelationshipsBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .relationships.builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BetaTestersIdRelationshipsBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BetaTestersIdRelationshipsBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1BetaTestersIdRelationshipsBuildsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .betaTesters(toValue(params))
          .relationships.builds.get({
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

export function getPostV1BetaTestersIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', 'POST'] as const
}

export function getPostV1BetaTestersIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaTestersIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .relationships.builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaTestersIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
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
  const mutationDefaults = getPostV1BetaTestersIdRelationshipsBuildsMutationOptions<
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

export function getDeleteV1BetaTestersIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', 'DELETE'] as const
}

export function getDeleteV1BetaTestersIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaTestersIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(toValue(params))
        .relationships.builds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaTestersIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.betaTesters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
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
  const mutationDefaults = getDeleteV1BetaTestersIdRelationshipsBuildsMutationOptions<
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

export function getV1BuildBetaDetailsQueryKey(
  options?: Parameters<typeof client.v1.buildBetaDetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails', keyArgs] as const
}

export function getV1BuildBetaDetailsQueryOptions(
  options?: Parameters<typeof client.v1.buildBetaDetails.get>[0],
) {
  return {
    queryKey: getV1BuildBetaDetailsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.buildBetaDetails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildBetaDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildBetaDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.buildBetaDetails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BuildBetaDetailsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.buildBetaDetails.get({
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

export function getV1BuildBetaDetailsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.buildBetaDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails/{id}', toValue(params), keyArgs] as const
}

export function getV1BuildBetaDetailsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.buildBetaDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildBetaDetailsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .buildBetaDetails(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildBetaDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.buildBetaDetails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildBetaDetailsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildBetaDetailsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .buildBetaDetails(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1BuildBetaDetailsIdMutationKey() {
  return ['v1', '/v1/buildBetaDetails/{id}', 'PATCH'] as const
}

export function getPatchV1BuildBetaDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.buildBetaDetails>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BuildBetaDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.buildBetaDetails(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BuildBetaDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.buildBetaDetails>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[1]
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
  const mutationDefaults = getPatchV1BuildBetaDetailsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BuildBetaDetailsIdBuildQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.buildBetaDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails/{id}/build', toValue(params), keyArgs] as const
}

export function getV1BuildBetaDetailsIdBuildQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.buildBetaDetails>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildBetaDetailsIdBuildQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .buildBetaDetails(toValue(params))
        .build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildBetaDetailsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.buildBetaDetails>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildBetaDetailsIdBuildQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildBetaDetailsIdBuildQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .buildBetaDetails(toValue(params))
          .build.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1BuildBetaNotificationsMutationKey() {
  return ['v1', '/v1/buildBetaNotifications', 'POST'] as const
}

export function getPostV1BuildBetaNotificationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.buildBetaNotifications.post>[0]
      options?: Parameters<typeof client.v1.buildBetaNotifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BuildBetaNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.buildBetaNotifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BuildBetaNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.buildBetaNotifications.post>[0]
            options?: Parameters<typeof client.v1.buildBetaNotifications.post>[1]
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
  const mutationDefaults = getPostV1BuildBetaNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BuildsQueryKey(options?: Parameters<typeof client.v1.builds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds', keyArgs] as const
}

export function getV1BuildsQueryOptions(options?: Parameters<typeof client.v1.builds.get>[0]) {
  return {
    queryKey: getV1BuildsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Builds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.builds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.builds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BuildsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.builds.get({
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

export function getV1BuildsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}', toValue(params), keyArgs] as const
}

export function getV1BuildsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1BuildsIdMutationKey() {
  return ['v1', '/v1/builds/{id}', 'PATCH'] as const
}

export function getPatchV1BuildsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.builds>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.builds>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BuildsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.builds(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BuildsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.builds>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.builds>['patch']>[1]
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
  const mutationDefaults = getPatchV1BuildsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BuildsIdAppQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/app', toValue(params), keyArgs] as const
}

export function getV1BuildsIdAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdAppQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdAppQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .app.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BuildsIdAppEncryptionDeclarationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/appEncryptionDeclaration', toValue(params), keyArgs] as const
}

export function getV1BuildsIdAppEncryptionDeclarationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdAppEncryptionDeclarationQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .appEncryptionDeclaration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdAppEncryptionDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdAppEncryptionDeclarationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1BuildsIdAppEncryptionDeclarationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .appEncryptionDeclaration.get({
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

export function getV1BuildsIdAppStoreVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/appStoreVersion', toValue(params), keyArgs] as const
}

export function getV1BuildsIdAppStoreVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdAppStoreVersionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .appStoreVersion.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdAppStoreVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdAppStoreVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdAppStoreVersionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .appStoreVersion.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BuildsIdBetaAppReviewSubmissionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/betaAppReviewSubmission', toValue(params), keyArgs] as const
}

export function getV1BuildsIdBetaAppReviewSubmissionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdBetaAppReviewSubmissionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .betaAppReviewSubmission.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdBetaAppReviewSubmission<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdBetaAppReviewSubmissionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdBetaAppReviewSubmissionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .betaAppReviewSubmission.get({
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

export function getV1BuildsIdBetaBuildLocalizationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/betaBuildLocalizations', toValue(params), keyArgs] as const
}

export function getV1BuildsIdBetaBuildLocalizationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdBetaBuildLocalizationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .betaBuildLocalizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdBetaBuildLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdBetaBuildLocalizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdBetaBuildLocalizationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .betaBuildLocalizations.get({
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

export function getV1BuildsIdBuildBetaDetailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/buildBetaDetail', toValue(params), keyArgs] as const
}

export function getV1BuildsIdBuildBetaDetailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdBuildBetaDetailQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .buildBetaDetail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdBuildBetaDetail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdBuildBetaDetailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdBuildBetaDetailQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .buildBetaDetail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BuildsIdDiagnosticSignaturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/diagnosticSignatures', toValue(params), keyArgs] as const
}

export function getV1BuildsIdDiagnosticSignaturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdDiagnosticSignaturesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .diagnosticSignatures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdDiagnosticSignatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdDiagnosticSignaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdDiagnosticSignaturesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .diagnosticSignatures.get({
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

export function getV1BuildsIdIconsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/icons', toValue(params), keyArgs] as const
}

export function getV1BuildsIdIconsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdIconsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .icons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdIcons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdIconsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdIconsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .icons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BuildsIdIndividualTestersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/individualTesters', toValue(params), keyArgs] as const
}

export function getV1BuildsIdIndividualTestersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdIndividualTestersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .individualTesters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdIndividualTesters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdIndividualTestersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdIndividualTestersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .individualTesters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BuildsIdPerfPowerMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/perfPowerMetrics', toValue(params), keyArgs] as const
}

export function getV1BuildsIdPerfPowerMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdPerfPowerMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .perfPowerMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdPerfPowerMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdPerfPowerMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdPerfPowerMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .perfPowerMetrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BuildsIdPreReleaseVersionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/preReleaseVersion', toValue(params), keyArgs] as const
}

export function getV1BuildsIdPreReleaseVersionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdPreReleaseVersionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .preReleaseVersion.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdPreReleaseVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdPreReleaseVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdPreReleaseVersionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .preReleaseVersion.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
) {
  return ['v1', '/v1/builds/{id}/relationships/appEncryptionDeclaration', toValue(params)] as const
}

export function getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .relationships.appEncryptionDeclaration.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdRelationshipsAppEncryptionDeclaration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.builds
                >['relationships']['appEncryptionDeclaration']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.builds
                >['relationships']['appEncryptionDeclaration']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .relationships.appEncryptionDeclaration.get({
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

export function getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/appEncryptionDeclaration', 'PATCH'] as const
}

export function getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .relationships.appEncryptionDeclaration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BuildsIdRelationshipsAppEncryptionDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.builds
                >['relationships']['appEncryptionDeclaration']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v1.builds
              >['relationships']['appEncryptionDeclaration']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v1.builds
              >['relationships']['appEncryptionDeclaration']['patch']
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
  const mutationDefaults = getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationMutationOptions<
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

export function getPostV1BuildsIdRelationshipsBetaGroupsMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/betaGroups', 'POST'] as const
}

export function getPostV1BuildsIdRelationshipsBetaGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BuildsIdRelationshipsBetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .relationships.betaGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BuildsIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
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
  const mutationDefaults = getPostV1BuildsIdRelationshipsBetaGroupsMutationOptions<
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

export function getDeleteV1BuildsIdRelationshipsBetaGroupsMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/betaGroups', 'DELETE'] as const
}

export function getDeleteV1BuildsIdRelationshipsBetaGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BuildsIdRelationshipsBetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .relationships.betaGroups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BuildsIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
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
  const mutationDefaults = getDeleteV1BuildsIdRelationshipsBetaGroupsMutationOptions<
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

export function getV1BuildsIdRelationshipsIndividualTestersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/builds/{id}/relationships/individualTesters',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1BuildsIdRelationshipsIndividualTestersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1BuildsIdRelationshipsIndividualTestersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .relationships.individualTesters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BuildsIdRelationshipsIndividualTesters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BuildsIdRelationshipsIndividualTestersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1BuildsIdRelationshipsIndividualTestersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .builds(toValue(params))
          .relationships.individualTesters.get({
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

export function getPostV1BuildsIdRelationshipsIndividualTestersMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/individualTesters', 'POST'] as const
}

export function getPostV1BuildsIdRelationshipsIndividualTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BuildsIdRelationshipsIndividualTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .relationships.individualTesters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BuildsIdRelationshipsIndividualTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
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
  const mutationDefaults = getPostV1BuildsIdRelationshipsIndividualTestersMutationOptions<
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

export function getDeleteV1BuildsIdRelationshipsIndividualTestersMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/individualTesters', 'DELETE'] as const
}

export function getDeleteV1BuildsIdRelationshipsIndividualTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BuildsIdRelationshipsIndividualTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(toValue(params))
        .relationships.individualTesters.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BuildsIdRelationshipsIndividualTesters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.builds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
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
  const mutationDefaults = getDeleteV1BuildsIdRelationshipsIndividualTestersMutationOptions<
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

export function getPostV1BundleIdCapabilitiesMutationKey() {
  return ['v1', '/v1/bundleIdCapabilities', 'POST'] as const
}

export function getPostV1BundleIdCapabilitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.bundleIdCapabilities.post>[0]
      options?: Parameters<typeof client.v1.bundleIdCapabilities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BundleIdCapabilitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIdCapabilities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BundleIdCapabilities<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.bundleIdCapabilities.post>[0]
            options?: Parameters<typeof client.v1.bundleIdCapabilities.post>[1]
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
  const mutationDefaults = getPostV1BundleIdCapabilitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BundleIdCapabilitiesIdMutationKey() {
  return ['v1', '/v1/bundleIdCapabilities/{id}', 'DELETE'] as const
}

export function getDeleteV1BundleIdCapabilitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIdCapabilities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BundleIdCapabilitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .bundleIdCapabilities(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BundleIdCapabilitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIdCapabilities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BundleIdCapabilitiesIdMutationOptions<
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

export function getPatchV1BundleIdCapabilitiesIdMutationKey() {
  return ['v1', '/v1/bundleIdCapabilities/{id}', 'PATCH'] as const
}

export function getPatchV1BundleIdCapabilitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIdCapabilities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BundleIdCapabilitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .bundleIdCapabilities(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BundleIdCapabilitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIdCapabilities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[1]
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
  const mutationDefaults = getPatchV1BundleIdCapabilitiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BundleIdsQueryKey(options?: Parameters<typeof client.v1.bundleIds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds', keyArgs] as const
}

export function getV1BundleIdsQueryOptions(
  options?: Parameters<typeof client.v1.bundleIds.get>[0],
) {
  return {
    queryKey: getV1BundleIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.bundleIds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1BundleIds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
          ReturnType<typeof getV1BundleIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bundleIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1BundleIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.bundleIds.get({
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

export function getPostV1BundleIdsMutationKey() {
  return ['v1', '/v1/bundleIds', 'POST'] as const
}

export function getPostV1BundleIdsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bundleIds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.bundleIds.post>[0]
      options?: Parameters<typeof client.v1.bundleIds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BundleIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BundleIds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.bundleIds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.bundleIds.post>[0]
            options?: Parameters<typeof client.v1.bundleIds.post>[1]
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
  const mutationDefaults = getPostV1BundleIdsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BundleIdsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}', toValue(params), keyArgs] as const
}

export function getV1BundleIdsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BundleIdsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .bundleIds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BundleIdsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BundleIdsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BundleIdsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .bundleIds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1BundleIdsIdMutationKey() {
  return ['v1', '/v1/bundleIds/{id}', 'DELETE'] as const
}

export function getDeleteV1BundleIdsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BundleIdsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIds(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BundleIdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[1]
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
  const mutationDefaults = getDeleteV1BundleIdsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1BundleIdsIdMutationKey() {
  return ['v1', '/v1/bundleIds/{id}', 'PATCH'] as const
}

export function getPatchV1BundleIdsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BundleIdsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIds(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BundleIdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[1]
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
  const mutationDefaults = getPatchV1BundleIdsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BundleIdsIdAppQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/app', toValue(params), keyArgs] as const
}

export function getV1BundleIdsIdAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BundleIdsIdAppQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .bundleIds(toValue(params))
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BundleIdsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BundleIdsIdAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BundleIdsIdAppQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .bundleIds(toValue(params))
          .app.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1BundleIdsIdBundleIdCapabilitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/bundleIdCapabilities', toValue(params), keyArgs] as const
}

export function getV1BundleIdsIdBundleIdCapabilitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BundleIdsIdBundleIdCapabilitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .bundleIds(toValue(params))
        .bundleIdCapabilities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BundleIdsIdBundleIdCapabilities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BundleIdsIdBundleIdCapabilitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BundleIdsIdBundleIdCapabilitiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .bundleIds(toValue(params))
          .bundleIdCapabilities.get({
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

export function getV1BundleIdsIdProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/profiles', toValue(params), keyArgs] as const
}

export function getV1BundleIdsIdProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1BundleIdsIdProfilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .bundleIds(toValue(params))
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1BundleIdsIdProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.bundleIds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1BundleIdsIdProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1BundleIdsIdProfilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .bundleIds(toValue(params))
          .profiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1CertificatesQueryKey(
  options?: Parameters<typeof client.v1.certificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates', keyArgs] as const
}

export function getV1CertificatesQueryOptions(
  options?: Parameters<typeof client.v1.certificates.get>[0],
) {
  return {
    queryKey: getV1CertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Certificates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.certificates.get({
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

export function getPostV1CertificatesMutationKey() {
  return ['v1', '/v1/certificates', 'POST'] as const
}

export function getPostV1CertificatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.certificates.post>[0]
      options?: Parameters<typeof client.v1.certificates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.certificates.post>[0]
            options?: Parameters<typeof client.v1.certificates.post>[1]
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
  const mutationDefaults = getPostV1CertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CertificatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates/{id}', toValue(params), keyArgs] as const
}

export function getV1CertificatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CertificatesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .certificates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CertificatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CertificatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CertificatesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .certificates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1CertificatesIdMutationKey() {
  return ['v1', '/v1/certificates/{id}', 'DELETE'] as const
}

export function getDeleteV1CertificatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CertificatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.certificates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[1]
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
  const mutationDefaults = getDeleteV1CertificatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DevicesQueryKey(options?: Parameters<typeof client.v1.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/devices', keyArgs] as const
}

export function getV1DevicesQueryOptions(options?: Parameters<typeof client.v1.devices.get>[0]) {
  return {
    queryKey: getV1DevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Devices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.devices.get({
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

export function getPostV1DevicesMutationKey() {
  return ['v1', '/v1/devices', 'POST'] as const
}

export function getPostV1DevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.devices.post>[0]
      options?: Parameters<typeof client.v1.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.devices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.devices.post>[0]
            options?: Parameters<typeof client.v1.devices.post>[1]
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
  const mutationDefaults = getPostV1DevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DevicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/devices/{id}', toValue(params), keyArgs] as const
}

export function getV1DevicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DevicesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DevicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DevicesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1DevicesIdMutationKey() {
  return ['v1', '/v1/devices/{id}', 'PATCH'] as const
}

export function getPatchV1DevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.devices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.devices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.devices(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.devices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.devices>['patch']>[1]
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
  const mutationDefaults = getPatchV1DevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DiagnosticSignaturesIdLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.diagnosticSignatures>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/diagnosticSignatures/{id}/logs', toValue(params), keyArgs] as const
}

export function getV1DiagnosticSignaturesIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.diagnosticSignatures>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DiagnosticSignaturesIdLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .diagnosticSignatures(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DiagnosticSignaturesIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.diagnosticSignatures>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DiagnosticSignaturesIdLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DiagnosticSignaturesIdLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .diagnosticSignatures(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1EndUserLicenseAgreementsMutationKey() {
  return ['v1', '/v1/endUserLicenseAgreements', 'POST'] as const
}

export function getPostV1EndUserLicenseAgreementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.endUserLicenseAgreements.post>[0]
      options?: Parameters<typeof client.v1.endUserLicenseAgreements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EndUserLicenseAgreementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.endUserLicenseAgreements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EndUserLicenseAgreements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.endUserLicenseAgreements.post>[0]
            options?: Parameters<typeof client.v1.endUserLicenseAgreements.post>[1]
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
  const mutationDefaults = getPostV1EndUserLicenseAgreementsMutationOptions<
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

export function getV1EndUserLicenseAgreementsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/endUserLicenseAgreements/{id}', toValue(params), keyArgs] as const
}

export function getV1EndUserLicenseAgreementsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EndUserLicenseAgreementsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .endUserLicenseAgreements(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EndUserLicenseAgreementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EndUserLicenseAgreementsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EndUserLicenseAgreementsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .endUserLicenseAgreements(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1EndUserLicenseAgreementsIdMutationKey() {
  return ['v1', '/v1/endUserLicenseAgreements/{id}', 'DELETE'] as const
}

export function getDeleteV1EndUserLicenseAgreementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EndUserLicenseAgreementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .endUserLicenseAgreements(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EndUserLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[1]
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
  const mutationDefaults = getDeleteV1EndUserLicenseAgreementsIdMutationOptions<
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

export function getPatchV1EndUserLicenseAgreementsIdMutationKey() {
  return ['v1', '/v1/endUserLicenseAgreements/{id}', 'PATCH'] as const
}

export function getPatchV1EndUserLicenseAgreementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1EndUserLicenseAgreementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .endUserLicenseAgreements(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1EndUserLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[1]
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
  const mutationDefaults = getPatchV1EndUserLicenseAgreementsIdMutationOptions<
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

export function getV1EndUserLicenseAgreementsIdTerritoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/endUserLicenseAgreements/{id}/territories', toValue(params), keyArgs] as const
}

export function getV1EndUserLicenseAgreementsIdTerritoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1EndUserLicenseAgreementsIdTerritoriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .endUserLicenseAgreements(toValue(params))
        .territories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EndUserLicenseAgreementsIdTerritories<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.endUserLicenseAgreements>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EndUserLicenseAgreementsIdTerritoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1EndUserLicenseAgreementsIdTerritoriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .endUserLicenseAgreements(toValue(params))
          .territories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1FinanceReportsQueryKey(
  options: Parameters<typeof client.v1.financeReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/financeReports', keyArgs] as const
}

export function getV1FinanceReportsQueryOptions(
  options: Parameters<typeof client.v1.financeReports.get>[0],
) {
  return {
    queryKey: getV1FinanceReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.financeReports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1FinanceReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.financeReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financeReports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.financeReports.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.financeReports.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1FinanceReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.financeReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1FinanceReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.financeReports.get({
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

export function getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/compatibleVersions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(toValue(params))
        .compatibleVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1GameCenterEnabledVersionsIdCompatibleVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(toValue(params))
          .compatibleVersions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: Parameters<
    ReturnType<
      typeof client.v1.gameCenterEnabledVersions
    >['relationships']['compatibleVersions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: Parameters<
    ReturnType<
      typeof client.v1.gameCenterEnabledVersions
    >['relationships']['compatibleVersions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(toValue(params))
        .relationships.compatibleVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.gameCenterEnabledVersions
                >['relationships']['compatibleVersions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.gameCenterEnabledVersions
                >['relationships']['compatibleVersions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v1.gameCenterEnabledVersions
      >['relationships']['compatibleVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(toValue(params))
          .relationships.compatibleVersions.get({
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

export function getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'POST',
  ] as const
}

export function getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.gameCenterEnabledVersions
          >['relationships']['compatibleVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(toValue(params))
        .relationships.compatibleVersions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.gameCenterEnabledVersions
                >['relationships']['compatibleVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['post']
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
  const mutationDefaults =
    getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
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

export function getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'DELETE',
  ] as const
}

export function getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.gameCenterEnabledVersions
          >['relationships']['compatibleVersions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(toValue(params))
        .relationships.compatibleVersions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.gameCenterEnabledVersions
                >['relationships']['compatibleVersions']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['delete']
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
  const mutationDefaults =
    getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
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

export function getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'PATCH',
  ] as const
}

export function getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.gameCenterEnabledVersions
          >['relationships']['compatibleVersions']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(toValue(params))
        .relationships.compatibleVersions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.gameCenterEnabledVersions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.gameCenterEnabledVersions
                >['relationships']['compatibleVersions']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['patch']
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
  const mutationDefaults =
    getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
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

export function getPostV1IdfaDeclarationsMutationKey() {
  return ['v1', '/v1/idfaDeclarations', 'POST'] as const
}

export function getPostV1IdfaDeclarationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.idfaDeclarations.post>[0]
      options?: Parameters<typeof client.v1.idfaDeclarations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IdfaDeclarationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.idfaDeclarations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1IdfaDeclarations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.idfaDeclarations.post>[0]
            options?: Parameters<typeof client.v1.idfaDeclarations.post>[1]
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
  const mutationDefaults = getPostV1IdfaDeclarationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1IdfaDeclarationsIdMutationKey() {
  return ['v1', '/v1/idfaDeclarations/{id}', 'DELETE'] as const
}

export function getDeleteV1IdfaDeclarationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.idfaDeclarations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IdfaDeclarationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .idfaDeclarations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IdfaDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.idfaDeclarations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[1]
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
  const mutationDefaults = getDeleteV1IdfaDeclarationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1IdfaDeclarationsIdMutationKey() {
  return ['v1', '/v1/idfaDeclarations/{id}', 'PATCH'] as const
}

export function getPatchV1IdfaDeclarationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.idfaDeclarations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1IdfaDeclarationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.idfaDeclarations(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1IdfaDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.idfaDeclarations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[1]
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
  const mutationDefaults = getPatchV1IdfaDeclarationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1InAppPurchasesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.inAppPurchases>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/inAppPurchases/{id}', toValue(params), keyArgs] as const
}

export function getV1InAppPurchasesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.inAppPurchases>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1InAppPurchasesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .inAppPurchases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1InAppPurchasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.inAppPurchases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1InAppPurchasesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1InAppPurchasesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .inAppPurchases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PreReleaseVersionsQueryKey(
  options?: Parameters<typeof client.v1.preReleaseVersions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions', keyArgs] as const
}

export function getV1PreReleaseVersionsQueryOptions(
  options?: Parameters<typeof client.v1.preReleaseVersions.get>[0],
) {
  return {
    queryKey: getV1PreReleaseVersionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.preReleaseVersions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PreReleaseVersions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PreReleaseVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.preReleaseVersions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PreReleaseVersionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.preReleaseVersions.get({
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

export function getV1PreReleaseVersionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}', toValue(params), keyArgs] as const
}

export function getV1PreReleaseVersionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PreReleaseVersionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .preReleaseVersions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PreReleaseVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PreReleaseVersionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PreReleaseVersionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .preReleaseVersions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PreReleaseVersionsIdAppQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}/app', toValue(params), keyArgs] as const
}

export function getV1PreReleaseVersionsIdAppQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PreReleaseVersionsIdAppQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .preReleaseVersions(toValue(params))
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PreReleaseVersionsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PreReleaseVersionsIdAppQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PreReleaseVersionsIdAppQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .preReleaseVersions(toValue(params))
          .app.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PreReleaseVersionsIdBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}/builds', toValue(params), keyArgs] as const
}

export function getV1PreReleaseVersionsIdBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1PreReleaseVersionsIdBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .preReleaseVersions(toValue(params))
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1PreReleaseVersionsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.preReleaseVersions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PreReleaseVersionsIdBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1PreReleaseVersionsIdBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .preReleaseVersions(toValue(params))
          .builds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProfilesQueryKey(options?: Parameters<typeof client.v1.profiles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles', keyArgs] as const
}

export function getV1ProfilesQueryOptions(options?: Parameters<typeof client.v1.profiles.get>[0]) {
  return {
    queryKey: getV1ProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Profiles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ProfilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.profiles.get({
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

export function getPostV1ProfilesMutationKey() {
  return ['v1', '/v1/profiles', 'POST'] as const
}

export function getPostV1ProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.profiles.post>[0]
      options?: Parameters<typeof client.v1.profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Profiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.profiles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.profiles.post>[0]
            options?: Parameters<typeof client.v1.profiles.post>[1]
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
  const mutationDefaults = getPostV1ProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProfilesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}', toValue(params), keyArgs] as const
}

export function getV1ProfilesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProfilesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .profiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProfilesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProfilesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProfilesIdMutationKey() {
  return ['v1', '/v1/profiles/{id}', 'DELETE'] as const
}

export function getDeleteV1ProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.profiles(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ProfilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProfilesIdBundleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/bundleId', toValue(params), keyArgs] as const
}

export function getV1ProfilesIdBundleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProfilesIdBundleIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .profiles(toValue(params))
        .bundleId.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProfilesIdBundleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProfilesIdBundleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProfilesIdBundleIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .profiles(toValue(params))
          .bundleId.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProfilesIdCertificatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/certificates', toValue(params), keyArgs] as const
}

export function getV1ProfilesIdCertificatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProfilesIdCertificatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .profiles(toValue(params))
        .certificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProfilesIdCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProfilesIdCertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProfilesIdCertificatesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .profiles(toValue(params))
          .certificates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProfilesIdDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/devices', toValue(params), keyArgs] as const
}

export function getV1ProfilesIdDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProfilesIdDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .profiles(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProfilesIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.profiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProfilesIdDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProfilesIdDevicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .profiles(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1RoutingAppCoveragesMutationKey() {
  return ['v1', '/v1/routingAppCoverages', 'POST'] as const
}

export function getPostV1RoutingAppCoveragesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.routingAppCoverages.post>[0]
      options?: Parameters<typeof client.v1.routingAppCoverages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RoutingAppCoveragesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.routingAppCoverages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RoutingAppCoverages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.routingAppCoverages.post>[0]
            options?: Parameters<typeof client.v1.routingAppCoverages.post>[1]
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
  const mutationDefaults = getPostV1RoutingAppCoveragesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RoutingAppCoveragesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.routingAppCoverages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/routingAppCoverages/{id}', toValue(params), keyArgs] as const
}

export function getV1RoutingAppCoveragesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.routingAppCoverages>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1RoutingAppCoveragesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .routingAppCoverages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1RoutingAppCoveragesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.routingAppCoverages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1RoutingAppCoveragesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1RoutingAppCoveragesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .routingAppCoverages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1RoutingAppCoveragesIdMutationKey() {
  return ['v1', '/v1/routingAppCoverages/{id}', 'DELETE'] as const
}

export function getDeleteV1RoutingAppCoveragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.routingAppCoverages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RoutingAppCoveragesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .routingAppCoverages(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RoutingAppCoveragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.routingAppCoverages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[1]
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
  const mutationDefaults = getDeleteV1RoutingAppCoveragesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1RoutingAppCoveragesIdMutationKey() {
  return ['v1', '/v1/routingAppCoverages/{id}', 'PATCH'] as const
}

export function getPatchV1RoutingAppCoveragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.routingAppCoverages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1RoutingAppCoveragesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .routingAppCoverages(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1RoutingAppCoveragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.routingAppCoverages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[1]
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
  const mutationDefaults = getPatchV1RoutingAppCoveragesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1SalesReportsQueryKey(
  options: Parameters<typeof client.v1.salesReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/salesReports', keyArgs] as const
}

export function getV1SalesReportsQueryOptions(
  options: Parameters<typeof client.v1.salesReports.get>[0],
) {
  return {
    queryKey: getV1SalesReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.salesReports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SalesReports<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SalesReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.salesReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SalesReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.salesReports.get({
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

export function getV1TerritoriesQueryKey(
  options?: Parameters<typeof client.v1.territories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/territories', keyArgs] as const
}

export function getV1TerritoriesQueryOptions(
  options?: Parameters<typeof client.v1.territories.get>[0],
) {
  return {
    queryKey: getV1TerritoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.territories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Territories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.territories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TerritoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.territories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TerritoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.territories.get({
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

export function getV1UserInvitationsQueryKey(
  options?: Parameters<typeof client.v1.userInvitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations', keyArgs] as const
}

export function getV1UserInvitationsQueryOptions(
  options?: Parameters<typeof client.v1.userInvitations.get>[0],
) {
  return {
    queryKey: getV1UserInvitationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.userInvitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1UserInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.userInvitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.userInvitations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.userInvitations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserInvitationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.userInvitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UserInvitationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.userInvitations.get({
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

export function getPostV1UserInvitationsMutationKey() {
  return ['v1', '/v1/userInvitations', 'POST'] as const
}

export function getPostV1UserInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.userInvitations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.userInvitations.post>[0]
      options?: Parameters<typeof client.v1.userInvitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UserInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.userInvitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UserInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.userInvitations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.userInvitations.post>[0]
            options?: Parameters<typeof client.v1.userInvitations.post>[1]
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
  const mutationDefaults = getPostV1UserInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UserInvitationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userInvitations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations/{id}', toValue(params), keyArgs] as const
}

export function getV1UserInvitationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userInvitations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UserInvitationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .userInvitations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UserInvitationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userInvitations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserInvitationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UserInvitationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .userInvitations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1UserInvitationsIdMutationKey() {
  return ['v1', '/v1/userInvitations/{id}', 'DELETE'] as const
}

export function getDeleteV1UserInvitationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.userInvitations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UserInvitationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.userInvitations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UserInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userInvitations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[1]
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
  const mutationDefaults = getDeleteV1UserInvitationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1UserInvitationsIdVisibleAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userInvitations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations/{id}/visibleApps', toValue(params), keyArgs] as const
}

export function getV1UserInvitationsIdVisibleAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userInvitations>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UserInvitationsIdVisibleAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .userInvitations(toValue(params))
        .visibleApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UserInvitationsIdVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.userInvitations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UserInvitationsIdVisibleAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UserInvitationsIdVisibleAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .userInvitations(toValue(params))
          .visibleApps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UsersQueryKey(options?: Parameters<typeof client.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users', keyArgs] as const
}

export function getV1UsersQueryOptions(options?: Parameters<typeof client.v1.users.get>[0]) {
  return {
    queryKey: getV1UsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
          ReturnType<typeof getV1UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1UsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.users.get({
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

export function getV1UsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}', toValue(params), keyArgs] as const
}

export function getV1UsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1UsersIdMutationKey() {
  return ['v1', '/v1/users/{id}', 'DELETE'] as const
}

export function getDeleteV1UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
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
  const mutationDefaults = getDeleteV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1UsersIdMutationKey() {
  return ['v1', '/v1/users/{id}', 'PATCH'] as const
}

export function getPatchV1UsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['patch']>[1]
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
  const mutationDefaults = getPatchV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersIdRelationshipsVisibleAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}/relationships/visibleApps', toValue(params), keyArgs] as const
}

export function getV1UsersIdRelationshipsVisibleAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1UsersIdRelationshipsVisibleAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .relationships.visibleApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersIdRelationshipsVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersIdRelationshipsVisibleAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersIdRelationshipsVisibleAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .relationships.visibleApps.get({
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

export function getPostV1UsersIdRelationshipsVisibleAppsMutationKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'POST'] as const
}

export function getPostV1UsersIdRelationshipsVisibleAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersIdRelationshipsVisibleAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .relationships.visibleApps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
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
  const mutationDefaults = getPostV1UsersIdRelationshipsVisibleAppsMutationOptions<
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

export function getDeleteV1UsersIdRelationshipsVisibleAppsMutationKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'DELETE'] as const
}

export function getDeleteV1UsersIdRelationshipsVisibleAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersIdRelationshipsVisibleAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .relationships.visibleApps.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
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
  const mutationDefaults = getDeleteV1UsersIdRelationshipsVisibleAppsMutationOptions<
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

export function getPatchV1UsersIdRelationshipsVisibleAppsMutationKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'PATCH'] as const
}

export function getPatchV1UsersIdRelationshipsVisibleAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1UsersIdRelationshipsVisibleAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .relationships.visibleApps.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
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
  const mutationDefaults = getPatchV1UsersIdRelationshipsVisibleAppsMutationOptions<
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

export function getV1UsersIdVisibleAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}/visibleApps', toValue(params), keyArgs] as const
}

export function getV1UsersIdVisibleAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UsersIdVisibleAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .users(toValue(params))
        .visibleApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UsersIdVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UsersIdVisibleAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UsersIdVisibleAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .users(toValue(params))
          .visibleApps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
