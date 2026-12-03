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

export function getAppsKey() {
  return ['apps'] as const
}

export function getPostAppsLicensingV1ProductProductIdSkuSkuIdUserMutationKey() {
  return ['apps', '/apps/licensing/v1/product/{productId}/sku/{skuId}/user', 'POST'] as const
}

export function getPostAppsLicensingV1ProductProductIdSkuSkuIdUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsLicensingV1ProductProductIdSkuSkuIdUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.licensing.v1
        .product(toValue(params))
        .sku(toValue(params2))
        .user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppsLicensingV1ProductProductIdSkuSkuIdUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.licensing.v1.product>['sku']
                >['user']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']['post']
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
  const mutationDefaults = getPostAppsLicensingV1ProductProductIdSkuSkuIdUserMutationOptions<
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

export function getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
) {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.licensing.v1
        .product(toValue(params))
        .sku(toValue(params2))
        .user(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
                >['get']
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
                  ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.licensing.v1
          .product(toValue(params))
          .sku(toValue(params2))
          .user(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationKey() {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    'PUT',
  ] as const
}

export function getPutAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.licensing.v1
        .product(toValue(params))
        .sku(toValue(params2))
        .user(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['put']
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
  const mutationDefaults = getPutAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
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

export function getDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationKey() {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    'DELETE',
  ] as const
}

export function getDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.licensing.v1
        .product(toValue(params))
        .sku(toValue(params2))
        .user(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['delete']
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
    getDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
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

export function getPatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationKey() {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    'PATCH',
  ] as const
}

export function getPatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.licensing.v1
        .product(toValue(params))
        .sku(toValue(params2))
        .user(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
              >['patch']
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
  const mutationDefaults = getPatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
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

export function getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/users',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.licensing.v1
        .product(toValue(params))
        .sku(toValue(params2))
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsLicensingV1ProductProductIdSkuSkuIdUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.apps.licensing.v1.product>['sku']
                >['users']['get']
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
                  ReturnType<typeof client.apps.licensing.v1.product>['sku']
                >['users']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.licensing.v1
          .product(toValue(params))
          .sku(toValue(params2))
          .users.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAppsLicensingV1ProductProductIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/licensing/v1/product/{productId}/users', toValue(params), keyArgs] as const
}

export function getAppsLicensingV1ProductProductIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getAppsLicensingV1ProductProductIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.apps.licensing.v1
        .product(toValue(params))
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAppsLicensingV1ProductProductIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.apps.licensing.v1.product>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAppsLicensingV1ProductProductIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAppsLicensingV1ProductProductIdUsersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.apps.licensing.v1
          .product(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
