import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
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
        .product(params)
        .sku(params2)
        .user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsLicensingV1ProductProductIdSkuSkuIdUser<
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
  params: () => Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: () => Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsLicensingV1ProductProductIdSkuSkuIdUserMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryKey(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
) {
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryOptions<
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
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryKey>
  >({
    queryKey: getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.licensing.v1
        .product(params)
        .sku(params2)
        .user(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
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
  params: () => Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: () => Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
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
        .product(params)
        .sku(params2)
        .user(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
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
  params: () => Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: () => Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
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
        .product(params)
        .sku(params2)
        .user(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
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
  params: () => Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: () => Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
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
        .product(params)
        .sku(params2)
        .user(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserId<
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
  params: () => Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: () => Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['user']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchAppsLicensingV1ProductProductIdSkuSkuIdUserUserIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryKey(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'apps',
    '/apps/licensing/v1/product/{productId}/sku/{skuId}/users',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryOptions<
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
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryKey>
  >({
    queryKey: getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.licensing.v1
        .product(params)
        .sku(params2)
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsLicensingV1ProductProductIdSkuSkuIdUsers<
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
  params: () => Parameters<typeof client.apps.licensing.v1.product>[0],
  params2: () => Parameters<ReturnType<typeof client.apps.licensing.v1.product>['sku']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['sku']>['users']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsLicensingV1ProductProductIdSkuSkuIdUsersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getAppsLicensingV1ProductProductIdUsersQueryKey(
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apps', '/apps/licensing/v1/product/{productId}/users', params, keyArgs] as const
}

export function getAppsLicensingV1ProductProductIdUsersQueryOptions<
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
  params: Parameters<typeof client.apps.licensing.v1.product>[0],
  options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppsLicensingV1ProductProductIdUsersQueryKey>
  >({
    queryKey: getAppsLicensingV1ProductProductIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apps.licensing.v1
        .product(params)
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAppsLicensingV1ProductProductIdUsers<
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
  params: () => Parameters<typeof client.apps.licensing.v1.product>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppsLicensingV1ProductProductIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.apps.licensing.v1.product>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppsLicensingV1ProductProductIdUsersQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
