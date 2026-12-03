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

export function usePostApiStorageProfileSystemProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.storage)['profile-system']['profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiStorageProfileSystemProfilesMutationOptions<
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

export function usePutApiStorageProfileSystemProfilesSchema<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']['schema']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiStorageProfileSystemProfilesSchemaMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiStorageProfileSystemProfilesProfileIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
) {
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
        .profiles(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiStorageProfileSystemProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiStorageProfileSystemProfilesProfileIdMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
) {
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
        .profiles(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiStorageProfileSystemProfilesProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiStorageProfileSystemProfilesProfileIdMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdAddressesQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/addresses',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdAddressesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .addresses.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdAddresses<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdAddressesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .addresses.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
) {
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
        .profiles(toValue(params))
        .addresses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStorageProfileSystemProfilesProfileIdAddresses<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiStorageProfileSystemProfilesProfileIdAddressesMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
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
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.api.storage)['profile-system']['profiles']
    >['addresses']['unmask']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .addresses.unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdAddressesUnmask<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.api.storage)['profile-system']['profiles']
      >['addresses']['unmask']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdAddressesUnmaskQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .addresses.unmask.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .addresses(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .addresses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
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
        .profiles(toValue(params))
        .addresses(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationOptions<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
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
        .profiles(toValue(params))
        .addresses(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiStorageProfileSystemProfilesProfileIdAddressesAddressId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchApiStorageProfileSystemProfilesProfileIdAddressesAddressIdMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >['unmask']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .addresses(toValue(params2))
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['unmask']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmaskQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .addresses(toValue(params2))
          .unmask.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .addresses(toValue(params2))
        .versions(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .addresses(toValue(params2))
          .versions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >['unmask']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .addresses(toValue(params2))
        .versions(toValue(params3))
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['addresses']
      >['versions']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmaskQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .addresses(toValue(params2))
          .versions(toValue(params3))
          .unmask.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/purchase-info',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        ['purchase-info'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['purchase-info']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdPurchaseInfoQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          ['purchase-info'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
) {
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
        .profiles(toValue(params))
        ['purchase-info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
) {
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
        .profiles(toValue(params))
        ['purchase-info'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
) {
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
        .profiles(toValue(params))
        ['purchase-info'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiStorageProfileSystemProfilesProfileIdPurchaseInfo<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchApiStorageProfileSystemProfilesProfileIdPurchaseInfoMutationOptions<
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

export function getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
) {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/purchase-info/unmask',
    toValue(params),
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.api.storage)['profile-system']['profiles']
    >['purchase-info']['unmask']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        ['purchase-info'].unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.api.storage)['profile-system']['profiles']
      >['purchase-info']['unmask']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmaskQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          ['purchase-info'].unmask.get({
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

export function getApiStorageProfileSystemProfilesProfileIdUnmaskQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/unmask',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdUnmaskQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdUnmaskQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdUnmask<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiStorageProfileSystemProfilesProfileIdUnmaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['unmask']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdUnmaskQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .unmask.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']>[0]
  >,
) {
  return [
    'api',
    '/api/storage/profile-system/profiles/{profileId}/versions/{profileVersionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']>[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
    >['unmask']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .profiles(toValue(params))
        .versions(toValue(params2))
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['profiles']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<
            typeof getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.api.storage)['profile-system']['profiles']>['versions']
      >['unmask']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmaskQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .profiles(toValue(params))
          .versions(toValue(params2))
          .unmask.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiStorageProfileSystemProspects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiStorageProfileSystemProspectsMutationOptions<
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

export function getApiStorageProfileSystemProspectsProspectIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
) {
  return ['api', '/api/storage/profile-system/prospects/{prospectId}', toValue(params)] as const
}

export function getApiStorageProfileSystemProspectsProspectIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiStorageProfileSystemProspectsProspectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .prospects(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProspectsProspectId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiStorageProfileSystemProspectsProspectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiStorageProfileSystemProspectsProspectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .prospects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
) {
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
        .prospects(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiStorageProfileSystemProspectsProspectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiStorageProfileSystemProspectsProspectIdMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
) {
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
        .prospects(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiStorageProfileSystemProspectsProspectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiStorageProfileSystemProspectsProspectIdMutationOptions<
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

export function getApiStorageProfileSystemProspectsProspectIdUnmaskQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/storage/profile-system/prospects/{prospectId}/unmask',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiStorageProfileSystemProspectsProspectIdUnmaskQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiStorageProfileSystemProspectsProspectIdUnmaskQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.storage['profile-system']
        .prospects(toValue(params))
        .unmask.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiStorageProfileSystemProspectsProspectIdUnmask<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.storage)['profile-system']['prospects']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getApiStorageProfileSystemProspectsProspectIdUnmaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.storage)['profile-system']['prospects']>['unmask']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiStorageProfileSystemProspectsProspectIdUnmaskQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.storage['profile-system']
          .prospects(toValue(params))
          .unmask.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
