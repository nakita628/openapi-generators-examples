import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getDevicesKey() {
  return ['devices'] as const
}

export function getLocationsKey() {
  return ['locations'] as const
}

export function getOsBrowsersKey() {
  return ['os-browsers'] as const
}

export function getProfilesKey() {
  return ['profiles'] as const
}

export function getResolutionsKey() {
  return ['resolutions'] as const
}

export function getStopKey() {
  return ['stop'] as const
}

export function getTestIdKey() {
  return ['{test_id}'] as const
}

export function getPostIndexMutationKey() {
  return ['', '/', 'POST'] as const
}

export function getPostIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
          TError,
          { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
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
    const mutationDefaults = getPostIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDevicesQueryKey(options?: Parameters<typeof client.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices', keyArgs] as const
}

export function getDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesQueryKey>
  >({
    queryKey: getDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDevices<
  TData = Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLocationsQueryKey() {
  return ['locations', '/locations'] as const
}

export function getLocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsQueryKey>
  >({
    queryKey: getLocationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLocations<
  TData = Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLocationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOsBrowsersQueryKey(
  options?: Parameters<(typeof client)['os-browsers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['os-browsers', '/os-browsers', keyArgs] as const
}

export function getOsBrowsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['os-browsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['os-browsers']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['os-browsers']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['os-browsers']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOsBrowsersQueryKey>
  >({
    queryKey: getOsBrowsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['os-browsers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOsBrowsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['os-browsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['os-browsers']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['os-browsers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOsBrowsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['os-browsers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOsBrowsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getProfilesQueryKey() {
  return ['profiles', '/profiles'] as const
}

export function getProfilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProfilesQueryKey>
  >({
    queryKey: getProfilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProfiles<
  TData = Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profiles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.profiles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProfilesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profiles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProfilesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getResolutionsQueryKey() {
  return ['resolutions', '/resolutions'] as const
}

export function getResolutionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.resolutions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resolutions.get>>['error'], null>,
>(options?: Parameters<typeof client.resolutions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.resolutions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResolutionsQueryKey>
  >({
    queryKey: getResolutionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.resolutions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createResolutions<
  TData = Extract<Awaited<ReturnType<typeof client.resolutions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.resolutions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.resolutions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getResolutionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.resolutions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getResolutionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutStopTestIdMutationKey() {
  return ['stop', '/stop/{test_id}', 'PUT'] as const
}

export function getPutStopTestIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stop>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stop>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stop>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stop>['put']>[0]
      options?: Parameters<ReturnType<typeof client.stop>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStopTestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stop(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutStopTestId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stop>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.stop>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stop>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.stop>['put']>[0]
            options?: Parameters<ReturnType<typeof client.stop>['put']>[1]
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
    const mutationDefaults = getPutStopTestIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTestIdQueryKey(params: Parameters<typeof client>[0]) {
  return ['{test_id}', '/{test_id}', params] as const
}

export function getTestIdQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestIdQueryKey>
  >({
    queryKey: getTestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTestId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTestIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTestIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTestIdZipQueryKey(params: Parameters<typeof client>[0]) {
  return ['{test_id}', '/{test_id}/zip', params] as const
}

export function getTestIdZipQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['zip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['zip']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['zip']['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['zip']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTestIdZipQueryKey>
  >({
    queryKey: getTestIdZipQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).zip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTestIdZip<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['zip']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['zip']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['zip']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTestIdZipQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['zip']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTestIdZipQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
