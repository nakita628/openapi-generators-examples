import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPatchV1AgeRatingDeclarationsIdKey() {
  return ['v1', '/v1/ageRatingDeclarations/{id}', 'PATCH'] as const
}

export function usePatchV1AgeRatingDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ageRatingDeclarations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AgeRatingDeclarationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .ageRatingDeclarations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppCategoriesKey(
  options?: Parameters<typeof client.v1.appCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories', keyArgs] as const
}

export function useGetV1AppCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appCategories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.appCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appCategories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.appCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppCategoriesIdKey(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}', params, keyArgs] as const
}

export function useGetV1AppCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppCategoriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appCategories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppCategoriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appCategories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppCategoriesIdParentKey(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}/parent', params, keyArgs] as const
}

export function useGetV1AppCategoriesIdParent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppCategoriesIdParentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appCategories(params).parent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppCategoriesIdParent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppCategoriesIdParentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appCategories(params).parent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppCategoriesIdSubcategoriesKey(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}/subcategories', params, keyArgs] as const
}

export function useGetV1AppCategoriesIdSubcategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppCategoriesIdSubcategoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appCategories(params)
          .subcategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppCategoriesIdSubcategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppCategoriesIdSubcategoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appCategories(params)
          .subcategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppEncryptionDeclarationsKey(
  options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations', keyArgs] as const
}

export function useGetV1AppEncryptionDeclarations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppEncryptionDeclarationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appEncryptionDeclarations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppEncryptionDeclarations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppEncryptionDeclarationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appEncryptionDeclarations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppEncryptionDeclarationsIdKey(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations/{id}', params, keyArgs] as const
}

export function useGetV1AppEncryptionDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppEncryptionDeclarationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appEncryptionDeclarations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppEncryptionDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppEncryptionDeclarationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appEncryptionDeclarations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppEncryptionDeclarationsIdAppKey(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations/{id}/app', params, keyArgs] as const
}

export function useGetV1AppEncryptionDeclarationsIdApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppEncryptionDeclarationsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appEncryptionDeclarations(params)
          .app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppEncryptionDeclarationsIdApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppEncryptionDeclarationsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appEncryptionDeclarations(params)
          .app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsKey() {
  return ['v1', '/v1/appEncryptionDeclarations/{id}/relationships/builds', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appEncryptionDeclarations(params)
          .relationships.builds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppInfoLocalizationsKey() {
  return ['v1', '/v1/appInfoLocalizations', 'POST'] as const
}

export function usePostV1AppInfoLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appInfoLocalizations.post>[0]
      options?: Parameters<typeof client.v1.appInfoLocalizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppInfoLocalizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appInfoLocalizations.post>[0]
        options?: Parameters<typeof client.v1.appInfoLocalizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appInfoLocalizations.post>[0]
            options?: Parameters<typeof client.v1.appInfoLocalizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appInfoLocalizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppInfoLocalizationsIdKey(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfoLocalizations/{id}', params, keyArgs] as const
}

export function useGetV1AppInfoLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfoLocalizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appInfoLocalizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfoLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfoLocalizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appInfoLocalizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppInfoLocalizationsIdKey() {
  return ['v1', '/v1/appInfoLocalizations/{id}', 'DELETE'] as const
}

export function useDeleteV1AppInfoLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppInfoLocalizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appInfoLocalizations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AppInfoLocalizationsIdKey() {
  return ['v1', '/v1/appInfoLocalizations/{id}', 'PATCH'] as const
}

export function usePatchV1AppInfoLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppInfoLocalizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appInfoLocalizations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppInfosIdKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}', params, keyArgs] as const
}

export function useGetV1AppInfosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appInfos(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appInfos(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AppInfosIdKey() {
  return ['v1', '/v1/appInfos/{id}', 'PATCH'] as const
}

export function usePatchV1AppInfosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppInfosIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appInfos(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppInfosIdAgeRatingDeclarationKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/ageRatingDeclaration', params, keyArgs] as const
}

export function useGetV1AppInfosIdAgeRatingDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdAgeRatingDeclarationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .ageRatingDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosIdAgeRatingDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdAgeRatingDeclarationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .ageRatingDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppInfosIdAppInfoLocalizationsKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/appInfoLocalizations', params, keyArgs] as const
}

export function useGetV1AppInfosIdAppInfoLocalizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdAppInfoLocalizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .appInfoLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosIdAppInfoLocalizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdAppInfoLocalizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .appInfoLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppInfosIdPrimaryCategoryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primaryCategory', params, keyArgs] as const
}

export function useGetV1AppInfosIdPrimaryCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdPrimaryCategoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appInfos(params).primaryCategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosIdPrimaryCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdPrimaryCategoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appInfos(params).primaryCategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppInfosIdPrimarySubcategoryOneKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primarySubcategoryOne', params, keyArgs] as const
}

export function useGetV1AppInfosIdPrimarySubcategoryOne<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdPrimarySubcategoryOneKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .primarySubcategoryOne.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosIdPrimarySubcategoryOne<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdPrimarySubcategoryOneKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .primarySubcategoryOne.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppInfosIdPrimarySubcategoryTwoKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primarySubcategoryTwo', params, keyArgs] as const
}

export function useGetV1AppInfosIdPrimarySubcategoryTwo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdPrimarySubcategoryTwoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .primarySubcategoryTwo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosIdPrimarySubcategoryTwo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdPrimarySubcategoryTwoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .primarySubcategoryTwo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppInfosIdSecondaryCategoryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondaryCategory', params, keyArgs] as const
}

export function useGetV1AppInfosIdSecondaryCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdSecondaryCategoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .secondaryCategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosIdSecondaryCategory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdSecondaryCategoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .secondaryCategory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppInfosIdSecondarySubcategoryOneKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondarySubcategoryOne', params, keyArgs] as const
}

export function useGetV1AppInfosIdSecondarySubcategoryOne<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdSecondarySubcategoryOneKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .secondarySubcategoryOne.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosIdSecondarySubcategoryOne<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdSecondarySubcategoryOneKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .secondarySubcategoryOne.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppInfosIdSecondarySubcategoryTwoKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondarySubcategoryTwo', params, keyArgs] as const
}

export function useGetV1AppInfosIdSecondarySubcategoryTwo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdSecondarySubcategoryTwoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .secondarySubcategoryTwo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppInfosIdSecondarySubcategoryTwo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppInfosIdSecondarySubcategoryTwoKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appInfos(params)
          .secondarySubcategoryTwo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppPreOrdersKey() {
  return ['v1', '/v1/appPreOrders', 'POST'] as const
}

export function usePostV1AppPreOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appPreOrders.post>[0]
      options?: Parameters<typeof client.v1.appPreOrders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppPreOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appPreOrders.post>[0]
        options?: Parameters<typeof client.v1.appPreOrders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appPreOrders.post>[0]
            options?: Parameters<typeof client.v1.appPreOrders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appPreOrders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppPreOrdersIdKey(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreOrders/{id}', params, keyArgs] as const
}

export function useGetV1AppPreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPreOrders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPreOrders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppPreOrdersIdKey() {
  return ['v1', '/v1/appPreOrders/{id}', 'DELETE'] as const
}

export function useDeleteV1AppPreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppPreOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appPreOrders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AppPreOrdersIdKey() {
  return ['v1', '/v1/appPreOrders/{id}', 'PATCH'] as const
}

export function usePatchV1AppPreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppPreOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appPreOrders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppPreviewSetsKey() {
  return ['v1', '/v1/appPreviewSets', 'POST'] as const
}

export function usePostV1AppPreviewSets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appPreviewSets.post>[0]
      options?: Parameters<typeof client.v1.appPreviewSets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppPreviewSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appPreviewSets.post>[0]
        options?: Parameters<typeof client.v1.appPreviewSets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appPreviewSets.post>[0]
            options?: Parameters<typeof client.v1.appPreviewSets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appPreviewSets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppPreviewSetsIdKey(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviewSets/{id}', params, keyArgs] as const
}

export function useGetV1AppPreviewSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreviewSetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPreviewSets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPreviewSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreviewSetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPreviewSets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppPreviewSetsIdKey() {
  return ['v1', '/v1/appPreviewSets/{id}', 'DELETE'] as const
}

export function useDeleteV1AppPreviewSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppPreviewSetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appPreviewSets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppPreviewSetsIdAppPreviewsKey(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviewSets/{id}/appPreviews', params, keyArgs] as const
}

export function useGetV1AppPreviewSetsIdAppPreviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreviewSetsIdAppPreviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appPreviewSets(params)
          .appPreviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPreviewSetsIdAppPreviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreviewSetsIdAppPreviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appPreviewSets(params)
          .appPreviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppPreviewSetsIdRelationshipsAppPreviewsKey(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviewSets/{id}/relationships/appPreviews', params, keyArgs] as const
}

export function useGetV1AppPreviewSetsIdRelationshipsAppPreviews<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreviewSetsIdRelationshipsAppPreviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appPreviewSets(params)
          .relationships.appPreviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPreviewSetsIdRelationshipsAppPreviews<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreviewSetsIdRelationshipsAppPreviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appPreviewSets(params)
          .relationships.appPreviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsKey() {
  return ['v1', '/v1/appPreviewSets/{id}/relationships/appPreviews', 'PATCH'] as const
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
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appPreviewSets(params)
          .relationships.appPreviews.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppPreviewsKey() {
  return ['v1', '/v1/appPreviews', 'POST'] as const
}

export function usePostV1AppPreviews<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviews.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appPreviews.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appPreviews.post>[0]
      options?: Parameters<typeof client.v1.appPreviews.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppPreviewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.appPreviews.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appPreviews.post>[0]
        options?: Parameters<typeof client.v1.appPreviews.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appPreviews.post>[0]
            options?: Parameters<typeof client.v1.appPreviews.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appPreviews.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppPreviewsIdKey(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviews/{id}', params, keyArgs] as const
}

export function useGetV1AppPreviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreviewsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPreviews(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPreviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPreviewsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPreviews(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppPreviewsIdKey() {
  return ['v1', '/v1/appPreviews/{id}', 'DELETE'] as const
}

export function useDeleteV1AppPreviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppPreviewsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appPreviews(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AppPreviewsIdKey() {
  return ['v1', '/v1/appPreviews/{id}', 'PATCH'] as const
}

export function usePatchV1AppPreviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppPreviewsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appPreviews(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppPricePointsKey(
  options?: Parameters<typeof client.v1.appPricePoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints', keyArgs] as const
}

export function useGetV1AppPricePoints<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.appPricePoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPricePointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPricePoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPricePoints<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.appPricePoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPricePointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPricePoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppPricePointsIdKey(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints/{id}', params, keyArgs] as const
}

export function useGetV1AppPricePointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPricePointsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPricePoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPricePointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPricePointsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPricePoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppPricePointsIdTerritoryKey(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints/{id}/territory', params, keyArgs] as const
}

export function useGetV1AppPricePointsIdTerritory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPricePointsIdTerritoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPricePoints(params).territory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPricePointsIdTerritory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPricePointsIdTerritoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPricePoints(params).territory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppPriceTiersKey(
  options?: Parameters<typeof client.v1.appPriceTiers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers', keyArgs] as const
}

export function useGetV1AppPriceTiers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.appPriceTiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPriceTiersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPriceTiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPriceTiers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.appPriceTiers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPriceTiersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPriceTiers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppPriceTiersIdKey(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers/{id}', params, keyArgs] as const
}

export function useGetV1AppPriceTiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPriceTiersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPriceTiers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPriceTiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPriceTiersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPriceTiers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppPriceTiersIdPricePointsKey(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers/{id}/pricePoints', params, keyArgs] as const
}

export function useGetV1AppPriceTiersIdPricePoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPriceTiersIdPricePointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPriceTiers(params).pricePoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPriceTiersIdPricePoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPriceTiersIdPricePointsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPriceTiers(params).pricePoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppPricesIdKey(
  params: Parameters<typeof client.v1.appPrices>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPrices/{id}', params, keyArgs] as const
}

export function useGetV1AppPricesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPrices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPricesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPrices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppPricesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPrices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppPricesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appPrices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppScreenshotSetsKey() {
  return ['v1', '/v1/appScreenshotSets', 'POST'] as const
}

export function usePostV1AppScreenshotSets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appScreenshotSets.post>[0]
      options?: Parameters<typeof client.v1.appScreenshotSets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppScreenshotSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appScreenshotSets.post>[0]
        options?: Parameters<typeof client.v1.appScreenshotSets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appScreenshotSets.post>[0]
            options?: Parameters<typeof client.v1.appScreenshotSets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appScreenshotSets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppScreenshotSetsIdKey(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshotSets/{id}', params, keyArgs] as const
}

export function useGetV1AppScreenshotSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppScreenshotSetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appScreenshotSets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppScreenshotSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppScreenshotSetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appScreenshotSets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppScreenshotSetsIdKey() {
  return ['v1', '/v1/appScreenshotSets/{id}', 'DELETE'] as const
}

export function useDeleteV1AppScreenshotSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppScreenshotSetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appScreenshotSets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppScreenshotSetsIdAppScreenshotsKey(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshotSets/{id}/appScreenshots', params, keyArgs] as const
}

export function useGetV1AppScreenshotSetsIdAppScreenshots<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppScreenshotSetsIdAppScreenshotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appScreenshotSets(params)
          .appScreenshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppScreenshotSetsIdAppScreenshots<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppScreenshotSetsIdAppScreenshotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appScreenshotSets(params)
          .appScreenshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppScreenshotSetsIdRelationshipsAppScreenshotsKey(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshotSets/{id}/relationships/appScreenshots', params, keyArgs] as const
}

export function useGetV1AppScreenshotSetsIdRelationshipsAppScreenshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppScreenshotSetsIdRelationshipsAppScreenshotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appScreenshotSets(params)
          .relationships.appScreenshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppScreenshotSetsIdRelationshipsAppScreenshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppScreenshotSetsIdRelationshipsAppScreenshotsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appScreenshotSets(params)
          .relationships.appScreenshots.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsKey() {
  return ['v1', '/v1/appScreenshotSets/{id}/relationships/appScreenshots', 'PATCH'] as const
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
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appScreenshotSets(params)
          .relationships.appScreenshots.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppScreenshotsKey() {
  return ['v1', '/v1/appScreenshots', 'POST'] as const
}

export function usePostV1AppScreenshots<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appScreenshots.post>[0]
      options?: Parameters<typeof client.v1.appScreenshots.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppScreenshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appScreenshots.post>[0]
        options?: Parameters<typeof client.v1.appScreenshots.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appScreenshots.post>[0]
            options?: Parameters<typeof client.v1.appScreenshots.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appScreenshots.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppScreenshotsIdKey(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshots/{id}', params, keyArgs] as const
}

export function useGetV1AppScreenshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppScreenshotsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appScreenshots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppScreenshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppScreenshotsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appScreenshots(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppScreenshotsIdKey() {
  return ['v1', '/v1/appScreenshots/{id}', 'DELETE'] as const
}

export function useDeleteV1AppScreenshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppScreenshotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appScreenshots(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AppScreenshotsIdKey() {
  return ['v1', '/v1/appScreenshots/{id}', 'PATCH'] as const
}

export function usePatchV1AppScreenshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppScreenshotsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appScreenshots(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppStoreReviewAttachmentsKey() {
  return ['v1', '/v1/appStoreReviewAttachments', 'POST'] as const
}

export function usePostV1AppStoreReviewAttachments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appStoreReviewAttachments.post>[0]
      options?: Parameters<typeof client.v1.appStoreReviewAttachments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppStoreReviewAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appStoreReviewAttachments.post>[0]
        options?: Parameters<typeof client.v1.appStoreReviewAttachments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appStoreReviewAttachments.post>[0]
            options?: Parameters<typeof client.v1.appStoreReviewAttachments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appStoreReviewAttachments.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppStoreReviewAttachmentsIdKey(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreReviewAttachments/{id}', params, keyArgs] as const
}

export function useGetV1AppStoreReviewAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreReviewAttachmentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appStoreReviewAttachments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreReviewAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreReviewAttachmentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appStoreReviewAttachments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppStoreReviewAttachmentsIdKey() {
  return ['v1', '/v1/appStoreReviewAttachments/{id}', 'DELETE'] as const
}

export function useDeleteV1AppStoreReviewAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppStoreReviewAttachmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreReviewAttachments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AppStoreReviewAttachmentsIdKey() {
  return ['v1', '/v1/appStoreReviewAttachments/{id}', 'PATCH'] as const
}

export function usePatchV1AppStoreReviewAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppStoreReviewAttachmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreReviewAttachments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppStoreReviewDetailsKey() {
  return ['v1', '/v1/appStoreReviewDetails', 'POST'] as const
}

export function usePostV1AppStoreReviewDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appStoreReviewDetails.post>[0]
      options?: Parameters<typeof client.v1.appStoreReviewDetails.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppStoreReviewDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appStoreReviewDetails.post>[0]
        options?: Parameters<typeof client.v1.appStoreReviewDetails.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appStoreReviewDetails.post>[0]
            options?: Parameters<typeof client.v1.appStoreReviewDetails.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appStoreReviewDetails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppStoreReviewDetailsIdKey(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreReviewDetails/{id}', params, keyArgs] as const
}

export function useGetV1AppStoreReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreReviewDetailsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appStoreReviewDetails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreReviewDetailsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appStoreReviewDetails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AppStoreReviewDetailsIdKey() {
  return ['v1', '/v1/appStoreReviewDetails/{id}', 'PATCH'] as const
}

export function usePatchV1AppStoreReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppStoreReviewDetailsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreReviewDetails(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsKey(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appStoreReviewDetails/{id}/appStoreReviewAttachments',
    params,
    keyArgs,
  ] as const
}

export function useGetV1AppStoreReviewDetailsIdAppStoreReviewAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreReviewDetails(params)
          .appStoreReviewAttachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreReviewDetailsIdAppStoreReviewAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreReviewDetails(params)
          .appStoreReviewAttachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppStoreVersionLocalizationsKey() {
  return ['v1', '/v1/appStoreVersionLocalizations', 'POST'] as const
}

export function usePostV1AppStoreVersionLocalizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppStoreVersionLocalizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[0]
        options?: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[0]
            options?: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appStoreVersionLocalizations.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppStoreVersionLocalizationsIdKey(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', params, keyArgs] as const
}

export function useGetV1AppStoreVersionLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionLocalizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionLocalizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppStoreVersionLocalizationsIdKey() {
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', 'DELETE'] as const
}

export function useDeleteV1AppStoreVersionLocalizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppStoreVersionLocalizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AppStoreVersionLocalizationsIdKey() {
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', 'PATCH'] as const
}

export function usePatchV1AppStoreVersionLocalizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppStoreVersionLocalizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppStoreVersionLocalizationsIdAppPreviewSetsKey(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersionLocalizations/{id}/appPreviewSets', params, keyArgs] as const
}

export function useGetV1AppStoreVersionLocalizationsIdAppPreviewSets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionLocalizationsIdAppPreviewSetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(params)
          .appPreviewSets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionLocalizationsIdAppPreviewSets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionLocalizationsIdAppPreviewSetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(params)
          .appPreviewSets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppStoreVersionLocalizationsIdAppScreenshotSetsKey(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersionLocalizations/{id}/appScreenshotSets', params, keyArgs] as const
}

export function useGetV1AppStoreVersionLocalizationsIdAppScreenshotSets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionLocalizationsIdAppScreenshotSetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(params)
          .appScreenshotSets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionLocalizationsIdAppScreenshotSets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionLocalizationsIdAppScreenshotSetsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersionLocalizations(params)
          .appScreenshotSets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppStoreVersionPhasedReleasesKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases', 'POST'] as const
}

export function usePostV1AppStoreVersionPhasedReleases<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppStoreVersionPhasedReleasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[0]
        options?: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[0]
            options?: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appStoreVersionPhasedReleases.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppStoreVersionPhasedReleasesIdKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases/{id}', 'DELETE'] as const
}

export function useDeleteV1AppStoreVersionPhasedReleasesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppStoreVersionPhasedReleasesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreVersionPhasedReleases(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AppStoreVersionPhasedReleasesIdKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases/{id}', 'PATCH'] as const
}

export function usePatchV1AppStoreVersionPhasedReleasesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppStoreVersionPhasedReleasesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreVersionPhasedReleases(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppStoreVersionSubmissionsKey() {
  return ['v1', '/v1/appStoreVersionSubmissions', 'POST'] as const
}

export function usePostV1AppStoreVersionSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppStoreVersionSubmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[0]
        options?: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[0]
            options?: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appStoreVersionSubmissions.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppStoreVersionSubmissionsIdKey() {
  return ['v1', '/v1/appStoreVersionSubmissions/{id}', 'DELETE'] as const
}

export function useDeleteV1AppStoreVersionSubmissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionSubmissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppStoreVersionSubmissionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreVersionSubmissions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppStoreVersionsKey() {
  return ['v1', '/v1/appStoreVersions', 'POST'] as const
}

export function usePostV1AppStoreVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.appStoreVersions.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppStoreVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.appStoreVersions.post>[0]
        options?: Parameters<typeof client.v1.appStoreVersions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.appStoreVersions.post>[0]
            options?: Parameters<typeof client.v1.appStoreVersions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.appStoreVersions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appStoreVersions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appStoreVersions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppStoreVersionsIdKey() {
  return ['v1', '/v1/appStoreVersions/{id}', 'DELETE'] as const
}

export function useDeleteV1AppStoreVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppStoreVersionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1AppStoreVersionsIdKey() {
  return ['v1', '/v1/appStoreVersions/{id}', 'PATCH'] as const
}

export function usePatchV1AppStoreVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppStoreVersionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdAgeRatingDeclarationKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/ageRatingDeclaration', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsIdAgeRatingDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAgeRatingDeclarationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .ageRatingDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdAgeRatingDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAgeRatingDeclarationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .ageRatingDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdAppStoreReviewDetailKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreReviewDetail', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsIdAppStoreReviewDetail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAppStoreReviewDetailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .appStoreReviewDetail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdAppStoreReviewDetail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAppStoreReviewDetailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .appStoreReviewDetail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdAppStoreVersionLocalizationsKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreVersionLocalizations', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsIdAppStoreVersionLocalizations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAppStoreVersionLocalizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .appStoreVersionLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdAppStoreVersionLocalizations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAppStoreVersionLocalizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .appStoreVersionLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdAppStoreVersionPhasedReleaseKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreVersionPhasedRelease', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsIdAppStoreVersionPhasedRelease<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAppStoreVersionPhasedReleaseKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .appStoreVersionPhasedRelease.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdAppStoreVersionPhasedRelease<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAppStoreVersionPhasedReleaseKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .appStoreVersionPhasedRelease.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdAppStoreVersionSubmissionKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreVersionSubmission', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsIdAppStoreVersionSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAppStoreVersionSubmissionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .appStoreVersionSubmission.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdAppStoreVersionSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdAppStoreVersionSubmissionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .appStoreVersionSubmission.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdBuildKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/build', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsIdBuild<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdBuildKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appStoreVersions(params).build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdBuild<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdBuildKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.appStoreVersions(params).build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdIdfaDeclarationKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/idfaDeclaration', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsIdIdfaDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdIdfaDeclarationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .idfaDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdIdfaDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdIdfaDeclarationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .idfaDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdRelationshipsBuildKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
) {
  return ['v1', '/v1/appStoreVersions/{id}/relationships/build', params] as const
}

export function useGetV1AppStoreVersionsIdRelationshipsBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdRelationshipsBuildKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .relationships.build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdRelationshipsBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdRelationshipsBuildKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .relationships.build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AppStoreVersionsIdRelationshipsBuildKey() {
  return ['v1', '/v1/appStoreVersions/{id}/relationships/build', 'PATCH'] as const
}

export function usePatchV1AppStoreVersionsIdRelationshipsBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppStoreVersionsIdRelationshipsBuildKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .relationships.build.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppStoreVersionsIdRoutingAppCoverageKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/routingAppCoverage', params, keyArgs] as const
}

export function useGetV1AppStoreVersionsIdRoutingAppCoverage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdRoutingAppCoverageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .routingAppCoverage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppStoreVersionsIdRoutingAppCoverage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppStoreVersionsIdRoutingAppCoverageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .appStoreVersions(params)
          .routingAppCoverage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsKey(options?: Parameters<typeof client.v1.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps', keyArgs] as const
}

export function useGetV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}', params, keyArgs] as const
}

export function useGetV1AppsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1AppsIdKey() {
  return ['v1', '/v1/apps/{id}', 'PATCH'] as const
}

export function usePatchV1AppsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1AppsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsIdAppInfosKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/appInfos', params, keyArgs] as const
}

export function useGetV1AppsIdAppInfos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdAppInfosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).appInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdAppInfos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdAppInfosKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).appInfos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdAppStoreVersionsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/appStoreVersions', params, keyArgs] as const
}

export function useGetV1AppsIdAppStoreVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdAppStoreVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).appStoreVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdAppStoreVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdAppStoreVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).appStoreVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdAvailableTerritoriesKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/availableTerritories', params, keyArgs] as const
}

export function useGetV1AppsIdAvailableTerritories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdAvailableTerritoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).availableTerritories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdAvailableTerritories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdAvailableTerritoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).availableTerritories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdBetaAppLocalizationsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaAppLocalizations', params, keyArgs] as const
}

export function useGetV1AppsIdBetaAppLocalizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBetaAppLocalizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).betaAppLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdBetaAppLocalizations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBetaAppLocalizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).betaAppLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdBetaAppReviewDetailKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaAppReviewDetail', params, keyArgs] as const
}

export function useGetV1AppsIdBetaAppReviewDetail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBetaAppReviewDetailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).betaAppReviewDetail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdBetaAppReviewDetail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBetaAppReviewDetailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).betaAppReviewDetail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdBetaGroupsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaGroups', params, keyArgs] as const
}

export function useGetV1AppsIdBetaGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBetaGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).betaGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdBetaGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBetaGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).betaGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdBetaLicenseAgreementKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaLicenseAgreement', params, keyArgs] as const
}

export function useGetV1AppsIdBetaLicenseAgreement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBetaLicenseAgreementKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).betaLicenseAgreement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdBetaLicenseAgreement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBetaLicenseAgreementKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).betaLicenseAgreement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdBuildsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/builds', params, keyArgs] as const
}

export function useGetV1AppsIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdEndUserLicenseAgreementKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/endUserLicenseAgreement', params, keyArgs] as const
}

export function useGetV1AppsIdEndUserLicenseAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdEndUserLicenseAgreementKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .endUserLicenseAgreement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdEndUserLicenseAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdEndUserLicenseAgreementKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .endUserLicenseAgreement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdGameCenterEnabledVersionsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/gameCenterEnabledVersions', params, keyArgs] as const
}

export function useGetV1AppsIdGameCenterEnabledVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdGameCenterEnabledVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .gameCenterEnabledVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdGameCenterEnabledVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdGameCenterEnabledVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .gameCenterEnabledVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdInAppPurchasesKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/inAppPurchases', params, keyArgs] as const
}

export function useGetV1AppsIdInAppPurchases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdInAppPurchasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).inAppPurchases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdInAppPurchases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdInAppPurchasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).inAppPurchases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdPerfPowerMetricsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/perfPowerMetrics', params, keyArgs] as const
}

export function useGetV1AppsIdPerfPowerMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdPerfPowerMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).perfPowerMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdPerfPowerMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdPerfPowerMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).perfPowerMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdPreOrderKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/preOrder', params, keyArgs] as const
}

export function useGetV1AppsIdPreOrder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdPreOrderKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).preOrder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdPreOrder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdPreOrderKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).preOrder.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdPreReleaseVersionsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/preReleaseVersions', params, keyArgs] as const
}

export function useGetV1AppsIdPreReleaseVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdPreReleaseVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).preReleaseVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdPreReleaseVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdPreReleaseVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).preReleaseVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsIdPricesKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/prices', params, keyArgs] as const
}

export function useGetV1AppsIdPrices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdPricesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).prices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsIdPrices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsIdPricesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).prices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppsIdRelationshipsBetaTestersKey() {
  return ['v1', '/v1/apps/{id}/relationships/betaTesters', 'DELETE'] as const
}

export function useDeleteV1AppsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsIdRelationshipsBetaTestersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .relationships.betaTesters.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaAppLocalizationsKey(
  options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations', keyArgs] as const
}

export function useGetV1BetaAppLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppLocalizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppLocalizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaAppLocalizationsKey() {
  return ['v1', '/v1/betaAppLocalizations', 'POST'] as const
}

export function usePostV1BetaAppLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.betaAppLocalizations.post>[0]
      options?: Parameters<typeof client.v1.betaAppLocalizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaAppLocalizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.betaAppLocalizations.post>[0]
        options?: Parameters<typeof client.v1.betaAppLocalizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.betaAppLocalizations.post>[0]
            options?: Parameters<typeof client.v1.betaAppLocalizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaAppLocalizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaAppLocalizationsIdKey(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations/{id}', params, keyArgs] as const
}

export function useGetV1BetaAppLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppLocalizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppLocalizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppLocalizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppLocalizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1BetaAppLocalizationsIdKey() {
  return ['v1', '/v1/betaAppLocalizations/{id}', 'DELETE'] as const
}

export function useDeleteV1BetaAppLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaAppLocalizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaAppLocalizations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1BetaAppLocalizationsIdKey() {
  return ['v1', '/v1/betaAppLocalizations/{id}', 'PATCH'] as const
}

export function usePatchV1BetaAppLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BetaAppLocalizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaAppLocalizations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaAppLocalizationsIdAppKey(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations/{id}/app', params, keyArgs] as const
}

export function useGetV1BetaAppLocalizationsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppLocalizationsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppLocalizations(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppLocalizationsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppLocalizationsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppLocalizations(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaAppReviewDetailsKey(
  options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails', keyArgs] as const
}

export function useGetV1BetaAppReviewDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppReviewDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaAppReviewDetailsIdKey(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails/{id}', params, keyArgs] as const
}

export function useGetV1BetaAppReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewDetailsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewDetails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewDetailsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewDetails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1BetaAppReviewDetailsIdKey() {
  return ['v1', '/v1/betaAppReviewDetails/{id}', 'PATCH'] as const
}

export function usePatchV1BetaAppReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BetaAppReviewDetailsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaAppReviewDetails(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaAppReviewDetailsIdAppKey(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails/{id}/app', params, keyArgs] as const
}

export function useGetV1BetaAppReviewDetailsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewDetailsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewDetails(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppReviewDetailsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewDetailsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewDetails(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaAppReviewSubmissionsKey(
  options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions', keyArgs] as const
}

export function useGetV1BetaAppReviewSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewSubmissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewSubmissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppReviewSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewSubmissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewSubmissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaAppReviewSubmissionsKey() {
  return ['v1', '/v1/betaAppReviewSubmissions', 'POST'] as const
}

export function usePostV1BetaAppReviewSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[0]
      options?: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaAppReviewSubmissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[0]
        options?: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[0]
            options?: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaAppReviewSubmissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaAppReviewSubmissionsIdKey(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions/{id}', params, keyArgs] as const
}

export function useGetV1BetaAppReviewSubmissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewSubmissionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewSubmissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppReviewSubmissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewSubmissionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaAppReviewSubmissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaAppReviewSubmissionsIdBuildKey(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions/{id}/build', params, keyArgs] as const
}

export function useGetV1BetaAppReviewSubmissionsIdBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewSubmissionsIdBuildKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaAppReviewSubmissions(params)
          .build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaAppReviewSubmissionsIdBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaAppReviewSubmissionsIdBuildKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaAppReviewSubmissions(params)
          .build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaBuildLocalizationsKey(
  options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations', keyArgs] as const
}

export function useGetV1BetaBuildLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaBuildLocalizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaBuildLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaBuildLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaBuildLocalizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaBuildLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaBuildLocalizationsKey() {
  return ['v1', '/v1/betaBuildLocalizations', 'POST'] as const
}

export function usePostV1BetaBuildLocalizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.betaBuildLocalizations.post>[0]
      options?: Parameters<typeof client.v1.betaBuildLocalizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaBuildLocalizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.betaBuildLocalizations.post>[0]
        options?: Parameters<typeof client.v1.betaBuildLocalizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.betaBuildLocalizations.post>[0]
            options?: Parameters<typeof client.v1.betaBuildLocalizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaBuildLocalizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaBuildLocalizationsIdKey(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations/{id}', params, keyArgs] as const
}

export function useGetV1BetaBuildLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaBuildLocalizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaBuildLocalizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaBuildLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaBuildLocalizationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaBuildLocalizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1BetaBuildLocalizationsIdKey() {
  return ['v1', '/v1/betaBuildLocalizations/{id}', 'DELETE'] as const
}

export function useDeleteV1BetaBuildLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaBuildLocalizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaBuildLocalizations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1BetaBuildLocalizationsIdKey() {
  return ['v1', '/v1/betaBuildLocalizations/{id}', 'PATCH'] as const
}

export function usePatchV1BetaBuildLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BetaBuildLocalizationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaBuildLocalizations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaBuildLocalizationsIdBuildKey(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations/{id}/build', params, keyArgs] as const
}

export function useGetV1BetaBuildLocalizationsIdBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaBuildLocalizationsIdBuildKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaBuildLocalizations(params)
          .build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaBuildLocalizationsIdBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaBuildLocalizationsIdBuildKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaBuildLocalizations(params)
          .build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaGroupsKey(options?: Parameters<typeof client.v1.betaGroups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups', keyArgs] as const
}

export function useGetV1BetaGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaGroupsKey() {
  return ['v1', '/v1/betaGroups', 'POST'] as const
}

export function usePostV1BetaGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.betaGroups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.betaGroups.post>[0]
      options?: Parameters<typeof client.v1.betaGroups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.betaGroups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.betaGroups.post>[0]
        options?: Parameters<typeof client.v1.betaGroups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.betaGroups.post>[0]
            options?: Parameters<typeof client.v1.betaGroups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaGroupsIdKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}', params, keyArgs] as const
}

export function useGetV1BetaGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1BetaGroupsIdKey() {
  return ['v1', '/v1/betaGroups/{id}', 'DELETE'] as const
}

export function useDeleteV1BetaGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaGroups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1BetaGroupsIdKey() {
  return ['v1', '/v1/betaGroups/{id}', 'PATCH'] as const
}

export function usePatchV1BetaGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BetaGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaGroups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaGroupsIdAppKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/app', params, keyArgs] as const
}

export function useGetV1BetaGroupsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaGroupsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaGroupsIdBetaTestersKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/betaTesters', params, keyArgs] as const
}

export function useGetV1BetaGroupsIdBetaTesters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdBetaTestersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups(params).betaTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaGroupsIdBetaTesters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdBetaTestersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups(params).betaTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaGroupsIdBuildsKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/builds', params, keyArgs] as const
}

export function useGetV1BetaGroupsIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaGroupsIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaGroups(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaGroupsIdRelationshipsBetaTestersKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', params, keyArgs] as const
}

export function useGetV1BetaGroupsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdRelationshipsBetaTestersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaGroups(params)
          .relationships.betaTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaGroupsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdRelationshipsBetaTestersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaGroups(params)
          .relationships.betaTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaGroupsIdRelationshipsBetaTestersKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', 'POST'] as const
}

export function usePostV1BetaGroupsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaGroupsIdRelationshipsBetaTestersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaGroups(params)
          .relationships.betaTesters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BetaGroupsIdRelationshipsBetaTestersKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', 'DELETE'] as const
}

export function useDeleteV1BetaGroupsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaGroupsIdRelationshipsBetaTestersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaGroups(params)
          .relationships.betaTesters.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaGroupsIdRelationshipsBuildsKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', params, keyArgs] as const
}

export function useGetV1BetaGroupsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdRelationshipsBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaGroups(params)
          .relationships.builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaGroupsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaGroupsIdRelationshipsBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaGroups(params)
          .relationships.builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaGroupsIdRelationshipsBuildsKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', 'POST'] as const
}

export function usePostV1BetaGroupsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaGroupsIdRelationshipsBuildsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaGroups(params)
          .relationships.builds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BetaGroupsIdRelationshipsBuildsKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', 'DELETE'] as const
}

export function useDeleteV1BetaGroupsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaGroupsIdRelationshipsBuildsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaGroups(params)
          .relationships.builds.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaLicenseAgreementsKey(
  options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements', keyArgs] as const
}

export function useGetV1BetaLicenseAgreements<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaLicenseAgreementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaLicenseAgreements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaLicenseAgreements<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaLicenseAgreementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaLicenseAgreements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaLicenseAgreementsIdKey(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements/{id}', params, keyArgs] as const
}

export function useGetV1BetaLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaLicenseAgreementsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaLicenseAgreements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaLicenseAgreementsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaLicenseAgreements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1BetaLicenseAgreementsIdKey() {
  return ['v1', '/v1/betaLicenseAgreements/{id}', 'PATCH'] as const
}

export function usePatchV1BetaLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BetaLicenseAgreementsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaLicenseAgreements(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaLicenseAgreementsIdAppKey(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements/{id}/app', params, keyArgs] as const
}

export function useGetV1BetaLicenseAgreementsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaLicenseAgreementsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaLicenseAgreements(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaLicenseAgreementsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaLicenseAgreementsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaLicenseAgreements(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaTesterInvitationsKey() {
  return ['v1', '/v1/betaTesterInvitations', 'POST'] as const
}

export function usePostV1BetaTesterInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.betaTesterInvitations.post>[0]
      options?: Parameters<typeof client.v1.betaTesterInvitations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaTesterInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.betaTesterInvitations.post>[0]
        options?: Parameters<typeof client.v1.betaTesterInvitations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.betaTesterInvitations.post>[0]
            options?: Parameters<typeof client.v1.betaTesterInvitations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaTesterInvitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaTestersKey(options?: Parameters<typeof client.v1.betaTesters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters', keyArgs] as const
}

export function useGetV1BetaTesters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaTesters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaTesters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.betaTesters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaTestersKey() {
  return ['v1', '/v1/betaTesters', 'POST'] as const
}

export function usePostV1BetaTesters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.betaTesters.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.betaTesters.post>[0]
      options?: Parameters<typeof client.v1.betaTesters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaTestersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.betaTesters.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.betaTesters.post>[0]
        options?: Parameters<typeof client.v1.betaTesters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.betaTesters.post>[0]
            options?: Parameters<typeof client.v1.betaTesters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaTesters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaTestersIdKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}', params, keyArgs] as const
}

export function useGetV1BetaTestersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaTestersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1BetaTestersIdKey() {
  return ['v1', '/v1/betaTesters/{id}', 'DELETE'] as const
}

export function useDeleteV1BetaTestersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaTestersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.betaTesters(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaTestersIdAppsKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/apps', params, keyArgs] as const
}

export function useGetV1BetaTestersIdApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters(params).apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaTestersIdApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters(params).apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaTestersIdBetaGroupsKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/betaGroups', params, keyArgs] as const
}

export function useGetV1BetaTestersIdBetaGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdBetaGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters(params).betaGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaTestersIdBetaGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdBetaGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters(params).betaGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaTestersIdBuildsKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/builds', params, keyArgs] as const
}

export function useGetV1BetaTestersIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaTestersIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.betaTesters(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BetaTestersIdRelationshipsAppsKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/apps', params, keyArgs] as const
}

export function useGetV1BetaTestersIdRelationshipsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdRelationshipsAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaTestersIdRelationshipsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdRelationshipsAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1BetaTestersIdRelationshipsAppsKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/apps', 'DELETE'] as const
}

export function useDeleteV1BetaTestersIdRelationshipsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaTestersIdRelationshipsAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.apps.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaTestersIdRelationshipsBetaGroupsKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', params, keyArgs] as const
}

export function useGetV1BetaTestersIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdRelationshipsBetaGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.betaGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaTestersIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdRelationshipsBetaGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.betaGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaTestersIdRelationshipsBetaGroupsKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', 'POST'] as const
}

export function usePostV1BetaTestersIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaTestersIdRelationshipsBetaGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.betaGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BetaTestersIdRelationshipsBetaGroupsKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', 'DELETE'] as const
}

export function useDeleteV1BetaTestersIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaTestersIdRelationshipsBetaGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.betaGroups.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BetaTestersIdRelationshipsBuildsKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', params, keyArgs] as const
}

export function useGetV1BetaTestersIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdRelationshipsBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BetaTestersIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BetaTestersIdRelationshipsBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BetaTestersIdRelationshipsBuildsKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', 'POST'] as const
}

export function usePostV1BetaTestersIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BetaTestersIdRelationshipsBuildsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.builds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BetaTestersIdRelationshipsBuildsKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', 'DELETE'] as const
}

export function useDeleteV1BetaTestersIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BetaTestersIdRelationshipsBuildsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .betaTesters(params)
          .relationships.builds.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BuildBetaDetailsKey(
  options?: Parameters<typeof client.v1.buildBetaDetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails', keyArgs] as const
}

export function useGetV1BuildBetaDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.buildBetaDetails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildBetaDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.buildBetaDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildBetaDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.buildBetaDetails.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildBetaDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.buildBetaDetails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildBetaDetailsIdKey(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails/{id}', params, keyArgs] as const
}

export function useGetV1BuildBetaDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildBetaDetailsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.buildBetaDetails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildBetaDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildBetaDetailsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.buildBetaDetails(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1BuildBetaDetailsIdKey() {
  return ['v1', '/v1/buildBetaDetails/{id}', 'PATCH'] as const
}

export function usePatchV1BuildBetaDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BuildBetaDetailsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .buildBetaDetails(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BuildBetaDetailsIdBuildKey(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails/{id}/build', params, keyArgs] as const
}

export function useGetV1BuildBetaDetailsIdBuild<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildBetaDetailsIdBuildKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.buildBetaDetails(params).build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildBetaDetailsIdBuild<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildBetaDetailsIdBuildKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.buildBetaDetails(params).build.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BuildBetaNotificationsKey() {
  return ['v1', '/v1/buildBetaNotifications', 'POST'] as const
}

export function usePostV1BuildBetaNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.buildBetaNotifications.post>[0]
      options?: Parameters<typeof client.v1.buildBetaNotifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BuildBetaNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.buildBetaNotifications.post>[0]
        options?: Parameters<typeof client.v1.buildBetaNotifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.buildBetaNotifications.post>[0]
            options?: Parameters<typeof client.v1.buildBetaNotifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.buildBetaNotifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BuildsKey(options?: Parameters<typeof client.v1.builds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds', keyArgs] as const
}

export function useGetV1Builds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.builds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.builds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Builds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.builds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.builds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}', params, keyArgs] as const
}

export function useGetV1BuildsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1BuildsIdKey() {
  return ['v1', '/v1/builds/{id}', 'PATCH'] as const
}

export function usePatchV1BuildsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.builds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.builds>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BuildsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.builds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.builds>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.builds>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.builds>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.builds(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BuildsIdAppKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/app', params, keyArgs] as const
}

export function useGetV1BuildsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdAppEncryptionDeclarationKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/appEncryptionDeclaration', params, keyArgs] as const
}

export function useGetV1BuildsIdAppEncryptionDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdAppEncryptionDeclarationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .appEncryptionDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdAppEncryptionDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdAppEncryptionDeclarationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .appEncryptionDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdAppStoreVersionKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/appStoreVersion', params, keyArgs] as const
}

export function useGetV1BuildsIdAppStoreVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdAppStoreVersionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).appStoreVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdAppStoreVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdAppStoreVersionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).appStoreVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdBetaAppReviewSubmissionKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/betaAppReviewSubmission', params, keyArgs] as const
}

export function useGetV1BuildsIdBetaAppReviewSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdBetaAppReviewSubmissionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .betaAppReviewSubmission.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdBetaAppReviewSubmission<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdBetaAppReviewSubmissionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .betaAppReviewSubmission.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdBetaBuildLocalizationsKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/betaBuildLocalizations', params, keyArgs] as const
}

export function useGetV1BuildsIdBetaBuildLocalizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdBetaBuildLocalizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .betaBuildLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdBetaBuildLocalizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdBetaBuildLocalizationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .betaBuildLocalizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdBuildBetaDetailKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/buildBetaDetail', params, keyArgs] as const
}

export function useGetV1BuildsIdBuildBetaDetail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdBuildBetaDetailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).buildBetaDetail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdBuildBetaDetail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdBuildBetaDetailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).buildBetaDetail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdDiagnosticSignaturesKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/diagnosticSignatures', params, keyArgs] as const
}

export function useGetV1BuildsIdDiagnosticSignatures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdDiagnosticSignaturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .diagnosticSignatures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdDiagnosticSignatures<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdDiagnosticSignaturesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .diagnosticSignatures.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdIconsKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/icons', params, keyArgs] as const
}

export function useGetV1BuildsIdIcons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdIconsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).icons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdIcons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdIconsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).icons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdIndividualTestersKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/individualTesters', params, keyArgs] as const
}

export function useGetV1BuildsIdIndividualTesters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdIndividualTestersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).individualTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdIndividualTesters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdIndividualTestersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).individualTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdPerfPowerMetricsKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/perfPowerMetrics', params, keyArgs] as const
}

export function useGetV1BuildsIdPerfPowerMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdPerfPowerMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).perfPowerMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdPerfPowerMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdPerfPowerMetricsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).perfPowerMetrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdPreReleaseVersionKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/preReleaseVersion', params, keyArgs] as const
}

export function useGetV1BuildsIdPreReleaseVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdPreReleaseVersionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).preReleaseVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdPreReleaseVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdPreReleaseVersionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.builds(params).preReleaseVersion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BuildsIdRelationshipsAppEncryptionDeclarationKey(
  params: Parameters<typeof client.v1.builds>[0],
) {
  return ['v1', '/v1/builds/{id}/relationships/appEncryptionDeclaration', params] as const
}

export function useGetV1BuildsIdRelationshipsAppEncryptionDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdRelationshipsAppEncryptionDeclarationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.appEncryptionDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdRelationshipsAppEncryptionDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdRelationshipsAppEncryptionDeclarationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.appEncryptionDeclaration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationKey() {
  return ['v1', '/v1/builds/{id}/relationships/appEncryptionDeclaration', 'PATCH'] as const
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
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.appEncryptionDeclaration.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BuildsIdRelationshipsBetaGroupsKey() {
  return ['v1', '/v1/builds/{id}/relationships/betaGroups', 'POST'] as const
}

export function usePostV1BuildsIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BuildsIdRelationshipsBetaGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.betaGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BuildsIdRelationshipsBetaGroupsKey() {
  return ['v1', '/v1/builds/{id}/relationships/betaGroups', 'DELETE'] as const
}

export function useDeleteV1BuildsIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BuildsIdRelationshipsBetaGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.betaGroups.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BuildsIdRelationshipsIndividualTestersKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/relationships/individualTesters', params, keyArgs] as const
}

export function useGetV1BuildsIdRelationshipsIndividualTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdRelationshipsIndividualTestersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.individualTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BuildsIdRelationshipsIndividualTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BuildsIdRelationshipsIndividualTestersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.individualTesters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BuildsIdRelationshipsIndividualTestersKey() {
  return ['v1', '/v1/builds/{id}/relationships/individualTesters', 'POST'] as const
}

export function usePostV1BuildsIdRelationshipsIndividualTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BuildsIdRelationshipsIndividualTestersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.individualTesters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BuildsIdRelationshipsIndividualTestersKey() {
  return ['v1', '/v1/builds/{id}/relationships/individualTesters', 'DELETE'] as const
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
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BuildsIdRelationshipsIndividualTestersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .builds(params)
          .relationships.individualTesters.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BundleIdCapabilitiesKey() {
  return ['v1', '/v1/bundleIdCapabilities', 'POST'] as const
}

export function usePostV1BundleIdCapabilities<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.bundleIdCapabilities.post>[0]
      options?: Parameters<typeof client.v1.bundleIdCapabilities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BundleIdCapabilitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.bundleIdCapabilities.post>[0]
        options?: Parameters<typeof client.v1.bundleIdCapabilities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.bundleIdCapabilities.post>[0]
            options?: Parameters<typeof client.v1.bundleIdCapabilities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bundleIdCapabilities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BundleIdCapabilitiesIdKey() {
  return ['v1', '/v1/bundleIdCapabilities/{id}', 'DELETE'] as const
}

export function useDeleteV1BundleIdCapabilitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIdCapabilities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BundleIdCapabilitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .bundleIdCapabilities(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1BundleIdCapabilitiesIdKey() {
  return ['v1', '/v1/bundleIdCapabilities/{id}', 'PATCH'] as const
}

export function usePatchV1BundleIdCapabilitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIdCapabilities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BundleIdCapabilitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .bundleIdCapabilities(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BundleIdsKey(options?: Parameters<typeof client.v1.bundleIds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds', keyArgs] as const
}

export function useGetV1BundleIds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.bundleIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bundleIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BundleIds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.bundleIds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bundleIds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BundleIdsKey() {
  return ['v1', '/v1/bundleIds', 'POST'] as const
}

export function usePostV1BundleIds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.bundleIds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.bundleIds.post>[0]
      options?: Parameters<typeof client.v1.bundleIds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BundleIdsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.bundleIds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.bundleIds.post>[0]
        options?: Parameters<typeof client.v1.bundleIds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.bundleIds.post>[0]
            options?: Parameters<typeof client.v1.bundleIds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bundleIds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BundleIdsIdKey(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}', params, keyArgs] as const
}

export function useGetV1BundleIdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bundleIds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BundleIdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bundleIds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1BundleIdsIdKey() {
  return ['v1', '/v1/bundleIds/{id}', 'DELETE'] as const
}

export function useDeleteV1BundleIdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BundleIdsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bundleIds(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1BundleIdsIdKey() {
  return ['v1', '/v1/bundleIds/{id}', 'PATCH'] as const
}

export function usePatchV1BundleIdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1BundleIdsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.bundleIds(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BundleIdsIdAppKey(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/app', params, keyArgs] as const
}

export function useGetV1BundleIdsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bundleIds(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BundleIdsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bundleIds(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BundleIdsIdBundleIdCapabilitiesKey(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/bundleIdCapabilities', params, keyArgs] as const
}

export function useGetV1BundleIdsIdBundleIdCapabilities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsIdBundleIdCapabilitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .bundleIds(params)
          .bundleIdCapabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BundleIdsIdBundleIdCapabilities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsIdBundleIdCapabilitiesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .bundleIds(params)
          .bundleIdCapabilities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BundleIdsIdProfilesKey(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/profiles', params, keyArgs] as const
}

export function useGetV1BundleIdsIdProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsIdProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bundleIds(params).profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BundleIdsIdProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BundleIdsIdProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.bundleIds(params).profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CertificatesKey(
  options?: Parameters<typeof client.v1.certificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates', keyArgs] as const
}

export function useGetV1Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CertificatesKey() {
  return ['v1', '/v1/certificates', 'POST'] as const
}

export function usePostV1Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.certificates.post>[0]
      options?: Parameters<typeof client.v1.certificates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.certificates.post>[0]
        options?: Parameters<typeof client.v1.certificates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.certificates.post>[0]
            options?: Parameters<typeof client.v1.certificates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.certificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CertificatesIdKey(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates/{id}', params, keyArgs] as const
}

export function useGetV1CertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1CertificatesIdKey() {
  return ['v1', '/v1/certificates/{id}', 'DELETE'] as const
}

export function useDeleteV1CertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CertificatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.certificates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DevicesKey(options?: Parameters<typeof client.v1.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/devices', keyArgs] as const
}

export function useGetV1Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DevicesKey() {
  return ['v1', '/v1/devices', 'POST'] as const
}

export function usePostV1Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.devices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.devices.post>[0]
      options?: Parameters<typeof client.v1.devices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.devices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.devices.post>[0]
        options?: Parameters<typeof client.v1.devices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.devices.post>[0]
            options?: Parameters<typeof client.v1.devices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.devices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DevicesIdKey(
  params: Parameters<typeof client.v1.devices>[0],
  options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/devices/{id}', params, keyArgs] as const
}

export function useGetV1DevicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DevicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DevicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DevicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1DevicesIdKey() {
  return ['v1', '/v1/devices/{id}', 'PATCH'] as const
}

export function usePatchV1DevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.devices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.devices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1DevicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.devices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.devices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.devices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.devices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.devices(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DiagnosticSignaturesIdLogsKey(
  params: Parameters<typeof client.v1.diagnosticSignatures>[0],
  options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/diagnosticSignatures/{id}/logs', params, keyArgs] as const
}

export function useGetV1DiagnosticSignaturesIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.diagnosticSignatures>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DiagnosticSignaturesIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.diagnosticSignatures(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DiagnosticSignaturesIdLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.diagnosticSignatures>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DiagnosticSignaturesIdLogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.diagnosticSignatures(params).logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EndUserLicenseAgreementsKey() {
  return ['v1', '/v1/endUserLicenseAgreements', 'POST'] as const
}

export function usePostV1EndUserLicenseAgreements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.endUserLicenseAgreements.post>[0]
      options?: Parameters<typeof client.v1.endUserLicenseAgreements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EndUserLicenseAgreementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.endUserLicenseAgreements.post>[0]
        options?: Parameters<typeof client.v1.endUserLicenseAgreements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.endUserLicenseAgreements.post>[0]
            options?: Parameters<typeof client.v1.endUserLicenseAgreements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.endUserLicenseAgreements.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EndUserLicenseAgreementsIdKey(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/endUserLicenseAgreements/{id}', params, keyArgs] as const
}

export function useGetV1EndUserLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EndUserLicenseAgreementsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.endUserLicenseAgreements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EndUserLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EndUserLicenseAgreementsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.endUserLicenseAgreements(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1EndUserLicenseAgreementsIdKey() {
  return ['v1', '/v1/endUserLicenseAgreements/{id}', 'DELETE'] as const
}

export function useDeleteV1EndUserLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EndUserLicenseAgreementsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .endUserLicenseAgreements(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1EndUserLicenseAgreementsIdKey() {
  return ['v1', '/v1/endUserLicenseAgreements/{id}', 'PATCH'] as const
}

export function usePatchV1EndUserLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1EndUserLicenseAgreementsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .endUserLicenseAgreements(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EndUserLicenseAgreementsIdTerritoriesKey(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/endUserLicenseAgreements/{id}/territories', params, keyArgs] as const
}

export function useGetV1EndUserLicenseAgreementsIdTerritories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EndUserLicenseAgreementsIdTerritoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .endUserLicenseAgreements(params)
          .territories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EndUserLicenseAgreementsIdTerritories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EndUserLicenseAgreementsIdTerritoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .endUserLicenseAgreements(params)
          .territories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinanceReportsKey(
  options: Parameters<typeof client.v1.financeReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/financeReports', keyArgs] as const
}

export function useGetV1FinanceReports<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financeReports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.financeReports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.financeReports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinanceReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.financeReports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.financeReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinanceReports<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financeReports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.financeReports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.financeReports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinanceReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.financeReports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.financeReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1GameCenterEnabledVersionsIdCompatibleVersionsKey(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/gameCenterEnabledVersions/{id}/compatibleVersions', params, keyArgs] as const
}

export function useGetV1GameCenterEnabledVersionsIdCompatibleVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GameCenterEnabledVersionsIdCompatibleVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(params)
          .compatibleVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GameCenterEnabledVersionsIdCompatibleVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GameCenterEnabledVersionsIdCompatibleVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(params)
          .compatibleVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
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
    params,
    keyArgs,
  ] as const
}

export function useGetV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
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
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.v1.gameCenterEnabledVersions
      >['relationships']['compatibleVersions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(params)
          .relationships.compatibleVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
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
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.v1.gameCenterEnabledVersions
      >['relationships']['compatibleVersions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(params)
          .relationships.compatibleVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(params)
          .relationships.compatibleVersions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(params)
          .relationships.compatibleVersions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.v1
          .gameCenterEnabledVersions(params)
          .relationships.compatibleVersions.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1IdfaDeclarationsKey() {
  return ['v1', '/v1/idfaDeclarations', 'POST'] as const
}

export function usePostV1IdfaDeclarations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.idfaDeclarations.post>[0]
      options?: Parameters<typeof client.v1.idfaDeclarations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1IdfaDeclarationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.idfaDeclarations.post>[0]
        options?: Parameters<typeof client.v1.idfaDeclarations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.idfaDeclarations.post>[0]
            options?: Parameters<typeof client.v1.idfaDeclarations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.idfaDeclarations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1IdfaDeclarationsIdKey() {
  return ['v1', '/v1/idfaDeclarations/{id}', 'DELETE'] as const
}

export function useDeleteV1IdfaDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.idfaDeclarations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1IdfaDeclarationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .idfaDeclarations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1IdfaDeclarationsIdKey() {
  return ['v1', '/v1/idfaDeclarations/{id}', 'PATCH'] as const
}

export function usePatchV1IdfaDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.idfaDeclarations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1IdfaDeclarationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .idfaDeclarations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1InAppPurchasesIdKey(
  params: Parameters<typeof client.v1.inAppPurchases>[0],
  options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/inAppPurchases/{id}', params, keyArgs] as const
}

export function useGetV1InAppPurchasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.inAppPurchases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InAppPurchasesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.inAppPurchases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InAppPurchasesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.inAppPurchases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InAppPurchasesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.inAppPurchases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PreReleaseVersionsKey(
  options?: Parameters<typeof client.v1.preReleaseVersions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions', keyArgs] as const
}

export function useGetV1PreReleaseVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.preReleaseVersions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreReleaseVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preReleaseVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PreReleaseVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.preReleaseVersions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreReleaseVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preReleaseVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PreReleaseVersionsIdKey(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}', params, keyArgs] as const
}

export function useGetV1PreReleaseVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreReleaseVersionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preReleaseVersions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PreReleaseVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreReleaseVersionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preReleaseVersions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PreReleaseVersionsIdAppKey(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}/app', params, keyArgs] as const
}

export function useGetV1PreReleaseVersionsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreReleaseVersionsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preReleaseVersions(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PreReleaseVersionsIdApp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreReleaseVersionsIdAppKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preReleaseVersions(params).app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PreReleaseVersionsIdBuildsKey(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}/builds', params, keyArgs] as const
}

export function useGetV1PreReleaseVersionsIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreReleaseVersionsIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preReleaseVersions(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PreReleaseVersionsIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PreReleaseVersionsIdBuildsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.preReleaseVersions(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProfilesKey(options?: Parameters<typeof client.v1.profiles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles', keyArgs] as const
}

export function useGetV1Profiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Profiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProfilesKey() {
  return ['v1', '/v1/profiles', 'POST'] as const
}

export function usePostV1Profiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.profiles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.profiles.post>[0]
      options?: Parameters<typeof client.v1.profiles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.profiles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.profiles.post>[0]
        options?: Parameters<typeof client.v1.profiles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.profiles.post>[0]
            options?: Parameters<typeof client.v1.profiles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProfilesIdKey(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}', params, keyArgs] as const
}

export function useGetV1ProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProfilesIdKey() {
  return ['v1', '/v1/profiles/{id}', 'DELETE'] as const
}

export function useDeleteV1ProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.profiles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProfilesIdBundleIdKey(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/bundleId', params, keyArgs] as const
}

export function useGetV1ProfilesIdBundleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesIdBundleIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles(params).bundleId.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProfilesIdBundleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesIdBundleIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles(params).bundleId.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProfilesIdCertificatesKey(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/certificates', params, keyArgs] as const
}

export function useGetV1ProfilesIdCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesIdCertificatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles(params).certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProfilesIdCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesIdCertificatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles(params).certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProfilesIdDevicesKey(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/devices', params, keyArgs] as const
}

export function useGetV1ProfilesIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProfilesIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProfilesIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.profiles(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1RoutingAppCoveragesKey() {
  return ['v1', '/v1/routingAppCoverages', 'POST'] as const
}

export function usePostV1RoutingAppCoverages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.routingAppCoverages.post>[0]
      options?: Parameters<typeof client.v1.routingAppCoverages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RoutingAppCoveragesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.routingAppCoverages.post>[0]
        options?: Parameters<typeof client.v1.routingAppCoverages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.routingAppCoverages.post>[0]
            options?: Parameters<typeof client.v1.routingAppCoverages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.routingAppCoverages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RoutingAppCoveragesIdKey(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/routingAppCoverages/{id}', params, keyArgs] as const
}

export function useGetV1RoutingAppCoveragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RoutingAppCoveragesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.routingAppCoverages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RoutingAppCoveragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RoutingAppCoveragesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.routingAppCoverages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1RoutingAppCoveragesIdKey() {
  return ['v1', '/v1/routingAppCoverages/{id}', 'DELETE'] as const
}

export function useDeleteV1RoutingAppCoveragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1RoutingAppCoveragesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .routingAppCoverages(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1RoutingAppCoveragesIdKey() {
  return ['v1', '/v1/routingAppCoverages/{id}', 'PATCH'] as const
}

export function usePatchV1RoutingAppCoveragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1RoutingAppCoveragesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .routingAppCoverages(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SalesReportsKey(options: Parameters<typeof client.v1.salesReports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/salesReports', keyArgs] as const
}

export function useGetV1SalesReports<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.salesReports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SalesReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.salesReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SalesReports<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReports.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.salesReports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SalesReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.salesReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TerritoriesKey(options?: Parameters<typeof client.v1.territories.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/territories', keyArgs] as const
}

export function useGetV1Territories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.territories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.territories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TerritoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.territories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Territories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.territories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.territories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TerritoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.territories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UserInvitationsKey(
  options?: Parameters<typeof client.v1.userInvitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations', keyArgs] as const
}

export function useGetV1UserInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.userInvitations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.userInvitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.userInvitations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.userInvitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.userInvitations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.userInvitations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.userInvitations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.userInvitations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UserInvitationsKey() {
  return ['v1', '/v1/userInvitations', 'POST'] as const
}

export function usePostV1UserInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.userInvitations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.userInvitations.post>[0]
      options?: Parameters<typeof client.v1.userInvitations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.userInvitations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.userInvitations.post>[0]
        options?: Parameters<typeof client.v1.userInvitations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.userInvitations.post>[0]
            options?: Parameters<typeof client.v1.userInvitations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.userInvitations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserInvitationsIdKey(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations/{id}', params, keyArgs] as const
}

export function useGetV1UserInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.userInvitations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.userInvitations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1UserInvitationsIdKey() {
  return ['v1', '/v1/userInvitations/{id}', 'DELETE'] as const
}

export function useDeleteV1UserInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UserInvitationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .userInvitations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserInvitationsIdVisibleAppsKey(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations/{id}/visibleApps', params, keyArgs] as const
}

export function useGetV1UserInvitationsIdVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsIdVisibleAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .userInvitations(params)
          .visibleApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserInvitationsIdVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsIdVisibleAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .userInvitations(params)
          .visibleApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersKey(options?: Parameters<typeof client.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users', keyArgs] as const
}

export function useGetV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersIdKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}', params, keyArgs] as const
}

export function useGetV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1UsersIdKey() {
  return ['v1', '/v1/users/{id}', 'DELETE'] as const
}

export function useDeleteV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1UsersIdKey() {
  return ['v1', '/v1/users/{id}', 'PATCH'] as const
}

export function usePatchV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.users>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersIdRelationshipsVisibleAppsKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}/relationships/visibleApps', params, keyArgs] as const
}

export function useGetV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersIdRelationshipsVisibleAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .relationships.visibleApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersIdRelationshipsVisibleAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .users(params)
          .relationships.visibleApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UsersIdRelationshipsVisibleAppsKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'POST'] as const
}

export function usePostV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersIdRelationshipsVisibleAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .relationships.visibleApps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersIdRelationshipsVisibleAppsKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'DELETE'] as const
}

export function useDeleteV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersIdRelationshipsVisibleAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .relationships.visibleApps.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1UsersIdRelationshipsVisibleAppsKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'PATCH'] as const
}

export function usePatchV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1UsersIdRelationshipsVisibleAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .users(params)
          .relationships.visibleApps.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersIdVisibleAppsKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}/visibleApps', params, keyArgs] as const
}

export function useGetV1UsersIdVisibleApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersIdVisibleAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).visibleApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersIdVisibleApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersIdVisibleAppsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).visibleApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
