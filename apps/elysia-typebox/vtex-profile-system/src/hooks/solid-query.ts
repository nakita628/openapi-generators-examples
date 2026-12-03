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

export function getPostApiStorageProfileSystemProfilesMutationKey() {
  return ['api', '/api/storage/profile-system/profiles', 'POST'] as const
}

export function getPostApiStorageProfileSystemProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.storage)['profile-system']['profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.storage)['profile-system']['profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.storage)['profile-system']['profiles']['post']>[0]
      options: Parameters<(typeof client.api.storage)['profile-system']['profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStorageProfileSystemProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system'].profiles.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStorageProfileSystemProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.storage)['profile-system']['profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.storage)['profile-system']['profiles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.storage)['profile-system']['profiles']['post']>[0]
            options: Parameters<
              (typeof client.api.storage)['profile-system']['profiles']['post']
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
    const mutationDefaults = getPostApiStorageProfileSystemProfilesMutationOptions<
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

export function getPutApiStorageProfileSystemProfilesSchemaMutationKey() {
  return ['api', '/api/storage/profile-system/profiles/schema', 'PUT'] as const
}

export function getPutApiStorageProfileSystemProfilesSchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']['schema']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']['schema']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
      >[0]
      options: Parameters<
        (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiStorageProfileSystemProfilesSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system'].profiles.schema.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiStorageProfileSystemProfilesSchema<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']['schema']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']['schema']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
            >[0]
            options: Parameters<
              (typeof client.api.storage)['profile-system']['profiles']['schema']['put']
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
    const mutationDefaults = getPutApiStorageProfileSystemProfilesSchemaMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/storage/profile-system/profiles/{profileId}', params, keyArgs] as const
}

export function getApiStorageProfileSystemProfilesProfileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiStorageProfileSystemProfilesProfileIdMutationKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}', 'DELETE'] as const
}

export function getDeleteApiStorageProfileSystemProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiStorageProfileSystemProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiStorageProfileSystemProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']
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
    const mutationDefaults = getDeleteApiStorageProfileSystemProfilesProfileIdMutationOptions<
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

export function getPatchApiStorageProfileSystemProfilesProfileIdMutationKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}', 'PATCH'] as const
}

export function getPatchApiStorageProfileSystemProfilesProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiStorageProfileSystemProfilesProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiStorageProfileSystemProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']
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
    const mutationDefaults = getPatchApiStorageProfileSystemProfilesProfileIdMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdAddressesQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses',
    params,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdAddressesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdAddresses<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['addresses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdAddressesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiStorageProfileSystemProfilesProfileIdAddressesMutationKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}/addresses', 'POST'] as const
}

export function getPostApiStorageProfileSystemProfilesProfileIdAddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStorageProfileSystemProfilesProfileIdAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStorageProfileSystemProfilesProfileIdAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['addresses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['addresses']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['addresses']['post']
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
      getPostApiStorageProfileSystemProfilesProfileIdAddressesMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.api.storage)['profile-system']['profiles']
    >['addresses']['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/unmask',
    params,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['addresses']['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['addresses']['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.api.storage)['profile-system']['profiles']
    >['addresses']['unmask']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['addresses']['unmask']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses.unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdAddressesUnmask<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['addresses']['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['addresses']['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['addresses']['unmask']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.api.storage)['profile-system']['profiles']
      >['addresses']['unmask']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationKey() {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    'DELETE',
  ] as const
}

export function getDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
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
      getDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationOptions<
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

export function getPatchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationKey() {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}',
    'PATCH',
  ] as const
}

export function getPatchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['patch']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
              >['patch']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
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
      getPatchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/unmask',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['unmask']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['unmask']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses(params2)
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
                >['unmask']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['unmask']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/versions/{addressVersionId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['versions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryKey
    >
  >({
    queryKey:
      getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses(params2)
        .versions(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      (typeof client.api.storage)['profile-system']['profiles']
                    >['addresses']
                  >['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['versions']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses/{addressId}/versions/{addressVersionId}/unmask',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >['unmask']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
            >['versions']
          >['unmask']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryKey
    >
  >({
    queryKey:
      getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .addresses(params2)
        .versions(params3)
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
          >['versions']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
  >[0],
  params3: () => Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['versions']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      (typeof client.api.storage)['profile-system']['profiles']
                    >['addresses']
                  >['versions']
                >['unmask']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
        >['versions']
      >['unmask']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    params,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        ['purchase-info'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['purchase-info']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}/purchase-info', 'POST'] as const
}

export function getPostApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        ['purchase-info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['purchase-info']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['post']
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
      getPostApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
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

export function getDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationKey() {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    'DELETE',
  ] as const
}

export function getDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        ['purchase-info'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['purchase-info']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['delete']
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
      getDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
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

export function getPatchApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationKey() {
  return ['api', '/api/storage/profile-system/profiles/{profileId}/purchase-info', 'PATCH'] as const
}

export function getPatchApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['patch']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        ['purchase-info'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['purchase-info']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['patch']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.api.storage)['profile-system']['profiles']
              >['purchase-info']['patch']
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
      getPatchApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
) {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/purchase-info/unmask',
    params,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.api.storage)['profile-system']['profiles']
    >['purchase-info']['unmask']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api.storage)['profile-system']['profiles']
          >['purchase-info']['unmask']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        ['purchase-info'].unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api.storage)['profile-system']['profiles']
        >['purchase-info']['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['purchase-info']['unmask']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.api.storage)['profile-system']['profiles']
      >['purchase-info']['unmask']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiStorageProfileSystemProfilesProfileIdUnmaskQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/unmask',
    params,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdUnmaskQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdUnmaskQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdUnmaskQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdUnmask<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['profiles']
                >['unmask']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdUnmaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdUnmaskQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
) {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}',
    params,
    params2,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
    >['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}/unmask',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
    >['unmask']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
          >['unmask']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryKey
    >
  >({
    queryKey: getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(params)
        .versions(params2)
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
        >['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
                >['unmask']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
      >['unmask']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiStorageProfileSystemProspectsMutationKey() {
  return ['api', '/api/storage/profile-system/prospects', 'POST'] as const
}

export function getPostApiStorageProfileSystemProspectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.storage)['profile-system']['prospects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.storage)['profile-system']['prospects']['post']>[0]
      options: Parameters<(typeof client.api.storage)['profile-system']['prospects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiStorageProfileSystemProspectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system'].prospects.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiStorageProfileSystemProspects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.storage)['profile-system']['prospects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.storage)['profile-system']['prospects']['post']>[0]
            options: Parameters<
              (typeof client.api.storage)['profile-system']['prospects']['post']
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
    const mutationDefaults = getPostApiStorageProfileSystemProspectsMutationOptions<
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

export function getApiStorageProfileSystemProspectsProspectIdQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
) {
  return ['api', '/api/storage/profile-system/prospects/{prospectId}', params] as const
}

export function getApiStorageProfileSystemProspectsProspectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProspectsProspectIdQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProspectsProspectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .prospects(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProspectsProspectId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProspectsProspectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProspectsProspectIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiStorageProfileSystemProspectsProspectIdMutationKey() {
  return ['api', '/api/storage/profile-system/prospects/{prospectId}', 'DELETE'] as const
}

export function getDeleteApiStorageProfileSystemProspectsProspectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiStorageProfileSystemProspectsProspectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .prospects(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiStorageProfileSystemProspectsProspectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']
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
    const mutationDefaults = getDeleteApiStorageProfileSystemProspectsProspectIdMutationOptions<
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

export function getPatchApiStorageProfileSystemProspectsProspectIdMutationKey() {
  return ['api', '/api/storage/profile-system/prospects/{prospectId}', 'PATCH'] as const
}

export function getPatchApiStorageProfileSystemProspectsProspectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiStorageProfileSystemProspectsProspectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.storage['profile-system']
        .prospects(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiStorageProfileSystemProspectsProspectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']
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
    const mutationDefaults = getPatchApiStorageProfileSystemProspectsProspectIdMutationOptions<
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

export function getApiStorageProfileSystemProspectsProspectIdUnmaskQueryKey(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/prospects/{prospectId}/unmask',
    params,
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProspectsProspectIdUnmaskQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiStorageProfileSystemProspectsProspectIdUnmaskQueryKey>
  >({
    queryKey: getApiStorageProfileSystemProspectsProspectIdUnmaskQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.storage['profile-system']
        .prospects(params)
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiStorageProfileSystemProspectsProspectIdUnmask<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.api.storage)['profile-system']['prospects']
                >['unmask']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiStorageProfileSystemProspectsProspectIdUnmaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiStorageProfileSystemProspectsProspectIdUnmaskQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
