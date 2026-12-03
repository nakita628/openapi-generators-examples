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

export function getActuatorKey() {
  return ['actuator'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getActuatorInfoQueryKey() {
  return ['actuator', '/actuator/info'] as const
}

export function getActuatorInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.actuator.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actuator.info.get>>['error'], null>,
>(options?: Parameters<typeof client.actuator.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.actuator.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getActuatorInfoQueryKey>
  >({
    queryKey: getActuatorInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.actuator.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActuatorInfo<
  TData = Extract<Awaited<ReturnType<typeof client.actuator.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actuator.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.actuator.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActuatorInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actuator.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getActuatorInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActuatorInfo<
  TData = Extract<Awaited<ReturnType<typeof client.actuator.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.actuator.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.actuator.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getActuatorInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.actuator.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getActuatorInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLogoutQueryKey() {
  return ['api', '/api/logout'] as const
}

export function getApiLogoutQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.get>>['error'], null>,
>(options?: Parameters<typeof client.api.logout.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.logout.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogoutQueryKey>
  >({
    queryKey: getApiLogoutQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogout<
  TData = Extract<Awaited<ReturnType<typeof client.api.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.logout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLogout<
  TData = Extract<Awaited<ReturnType<typeof client.api.logout.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.logout.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.logout.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLogoutQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiLogoutMutationKey() {
  return ['api', '/api/logout', 'POST'] as const
}

export function getPostApiLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.logout.post>[0]
      options?: Parameters<typeof client.api.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.logout.post>[0]
          options?: Parameters<typeof client.api.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AgeRatingsQueryKey(
  options?: Parameters<(typeof client.api.v1)['age-ratings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/age-ratings', keyArgs] as const
}

export function getApiV1AgeRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['age-ratings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AgeRatingsQueryKey>
  >({
    queryKey: getApiV1AgeRatingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['age-ratings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AgeRatings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AgeRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['age-ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AgeRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AgeRatings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['age-ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AgeRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['age-ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AgeRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AnnouncementsQueryKey() {
  return ['api', '/api/v1/announcements'] as const
}

export function getApiV1AnnouncementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.announcements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.announcements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AnnouncementsQueryKey>
  >({
    queryKey: getApiV1AnnouncementsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.announcements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Announcements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AnnouncementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Announcements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.announcements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AnnouncementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.announcements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AnnouncementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1AnnouncementsMutationKey() {
  return ['api', '/api/v1/announcements', 'PUT'] as const
}

export function getPutApiV1AnnouncementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.announcements.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.announcements.put>[0]
      options?: Parameters<typeof client.api.v1.announcements.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AnnouncementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.announcements.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1Announcements<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.announcements.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.announcements.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.announcements.put>[0]
          options?: Parameters<typeof client.api.v1.announcements.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1AnnouncementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AuthorsQueryKey(options?: Parameters<typeof client.api.v1.authors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/authors', keyArgs] as const
}

export function getApiV1AuthorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.authors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.authors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.authors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AuthorsQueryKey>
  >({
    queryKey: getApiV1AuthorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.authors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Authors<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.authors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.authors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.authors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AuthorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Authors<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.authors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.authors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.authors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AuthorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AuthorsNamesQueryKey(
  options?: Parameters<typeof client.api.v1.authors.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/authors/names', keyArgs] as const
}

export function getApiV1AuthorsNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.authors.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.authors.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.authors.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AuthorsNamesQueryKey>
  >({
    queryKey: getApiV1AuthorsNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.authors.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AuthorsNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.authors.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.authors.names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AuthorsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.authors.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AuthorsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AuthorsNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.authors.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.authors.names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AuthorsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.authors.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AuthorsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1AuthorsRolesQueryKey() {
  return ['api', '/api/v1/authors/roles'] as const
}

export function getApiV1AuthorsRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.authors.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AuthorsRolesQueryKey>
  >({
    queryKey: getApiV1AuthorsRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.authors.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AuthorsRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AuthorsRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.authors.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1AuthorsRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AuthorsRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.authors.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AuthorsRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.authors.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1AuthorsRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BooksQueryKey(options?: Parameters<typeof client.api.v1.books.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/books', keyArgs] as const
}

export function getApiV1BooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.books.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.books.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksQueryKey>
  >({
    queryKey: getApiV1BooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.books.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Books<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.books.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.books.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Books<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.books.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.books.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.books.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1BooksDuplicatesQueryKey(
  options?: Parameters<typeof client.api.v1.books.duplicates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/books/duplicates', keyArgs] as const
}

export function getApiV1BooksDuplicatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.books.duplicates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksDuplicatesQueryKey>
  >({
    queryKey: getApiV1BooksDuplicatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.books.duplicates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksDuplicates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksDuplicatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.books.duplicates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BooksDuplicatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BooksDuplicates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.duplicates.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksDuplicatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.books.duplicates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BooksDuplicatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1BooksImportMutationKey() {
  return ['api', '/api/v1/books/import', 'POST'] as const
}

export function getPostApiV1BooksImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.books.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.books.import.post>[0]
      options?: Parameters<typeof client.api.v1.books.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BooksImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BooksImport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.books.import.post>[0]
          options?: Parameters<typeof client.api.v1.books.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1BooksImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1BooksLatestQueryKey(
  options?: Parameters<typeof client.api.v1.books.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/books/latest', keyArgs] as const
}

export function getApiV1BooksLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.books.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.books.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksLatestQueryKey>
  >({
    queryKey: getApiV1BooksLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.books.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.books.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BooksLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BooksLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.books.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BooksLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1BooksListMutationKey() {
  return ['api', '/api/v1/books/list', 'POST'] as const
}

export function getPostApiV1BooksListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.books.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.books.list.post>[0]
      options?: Parameters<typeof client.api.v1.books.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BooksListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BooksList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.books.list.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.books.list.post>[0]
          options?: Parameters<typeof client.api.v1.books.list.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1BooksListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1BooksMetadataMutationKey() {
  return ['api', '/api/v1/books/metadata', 'PATCH'] as const
}

export function getPatchApiV1BooksMetadataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.books.metadata.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.books.metadata.patch>[0]
      options?: Parameters<typeof client.api.v1.books.metadata.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1BooksMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books.metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1BooksMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.metadata.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.metadata.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.books.metadata.patch>[0]
          options?: Parameters<typeof client.api.v1.books.metadata.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1BooksMetadataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1BooksOndeckQueryKey(
  options?: Parameters<typeof client.api.v1.books.ondeck.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/books/ondeck', keyArgs] as const
}

export function getApiV1BooksOndeckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.books.ondeck.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksOndeckQueryKey>
  >({
    queryKey: getApiV1BooksOndeckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.books.ondeck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksOndeck<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksOndeckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.books.ondeck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BooksOndeckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BooksOndeck<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.ondeck.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksOndeckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.books.ondeck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BooksOndeckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1BooksThumbnailsMutationKey() {
  return ['api', '/api/v1/books/thumbnails', 'PUT'] as const
}

export function getPutApiV1BooksThumbnailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.thumbnails.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.books.thumbnails.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.books.thumbnails.put>[0]
      options?: Parameters<typeof client.api.v1.books.thumbnails.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BooksThumbnailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books.thumbnails.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BooksThumbnails<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.books.thumbnails.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.books.thumbnails.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.books.thumbnails.put>[0]
          options?: Parameters<typeof client.api.v1.books.thumbnails.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1BooksThumbnailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdQueryKey(params: Parameters<typeof client.api.v1.books>[0]) {
  return ['api', '/api/v1/books/{bookId}', params] as const
}

export function getApiV1BooksBookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdQueryKey>
  >({
    queryKey: getApiV1BooksBookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1BooksBookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1BooksBookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1BooksBookIdAnalyzeMutationKey() {
  return ['api', '/api/v1/books/{bookId}/analyze', 'POST'] as const
}

export function getPostApiV1BooksBookIdAnalyzeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.books>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['analyze']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.books>['analyze']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.books>['analyze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BooksBookIdAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books(params).analyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BooksBookIdAnalyze<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['analyze']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.books>['analyze']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.books>['analyze']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1BooksBookIdAnalyzeMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1BooksBookIdFileQueryKey(params: Parameters<typeof client.api.v1.books>[0]) {
  return ['api', '/api/v1/books/{bookId}/file', params] as const
}

export function getApiV1BooksBookIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdFileQueryKey>
  >({
    queryKey: getApiV1BooksBookIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1BooksBookIdFileMutationKey() {
  return ['api', '/api/v1/books/{bookId}/file', 'DELETE'] as const
}

export function getDeleteApiV1BooksBookIdFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.books>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.books>['file']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.books>['file']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BooksBookIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books(params).file.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BooksBookIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.books>['file']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.books>['file']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1BooksBookIdFileMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1BooksBookIdFileQueryKey(params: Parameters<typeof client.api.v1.books>[0]) {
  return ['api', '/api/v1/books/{bookId}/file/*', params] as const
}

export function getApiV1BooksBookIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['file']['*']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdFileQueryKey>
  >({
    queryKey: getApiV1BooksBookIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .file['*'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['file']['*']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['file']['*']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['file']['*']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdManifestQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/manifest', params] as const
}

export function getApiV1BooksBookIdManifestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdManifestQueryKey>
  >({
    queryKey: getApiV1BooksBookIdManifestQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .manifest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdManifest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdManifestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdManifestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdManifest<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdManifestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdManifestQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdManifestDivinaQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/manifest/divina', params] as const
}

export function getApiV1BooksBookIdManifestDivinaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdManifestDivinaQueryKey>
  >({
    queryKey: getApiV1BooksBookIdManifestDivinaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .manifest.divina.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdManifestDivina<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdManifestDivinaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdManifestDivinaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdManifestDivina<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdManifestDivinaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['divina']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdManifestDivinaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdManifestEpubQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/manifest/epub', params] as const
}

export function getApiV1BooksBookIdManifestEpubQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdManifestEpubQueryKey>
  >({
    queryKey: getApiV1BooksBookIdManifestEpubQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .manifest.epub.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdManifestEpub<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdManifestEpubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdManifestEpubQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdManifestEpub<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdManifestEpubQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['epub']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdManifestEpubQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdManifestPdfQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/manifest/pdf', params] as const
}

export function getApiV1BooksBookIdManifestPdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdManifestPdfQueryKey>
  >({
    queryKey: getApiV1BooksBookIdManifestPdfQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .manifest.pdf.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdManifestPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdManifestPdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdManifestPdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdManifestPdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdManifestPdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['manifest']['pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdManifestPdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV1BooksBookIdMetadataMutationKey() {
  return ['api', '/api/v1/books/{bookId}/metadata', 'PATCH'] as const
}

export function getPatchApiV1BooksBookIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.books>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.books>['metadata']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.books>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1BooksBookIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1BooksBookIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.books>['metadata']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.books>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1BooksBookIdMetadataMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1BooksBookIdMetadataRefreshMutationKey() {
  return ['api', '/api/v1/books/{bookId}/metadata/refresh', 'POST'] as const
}

export function getPostApiV1BooksBookIdMetadataRefreshMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.books>['metadata']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.books>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['metadata']['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.books>['metadata']['refresh']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.books>['metadata']['refresh']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BooksBookIdMetadataRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books(params).metadata.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BooksBookIdMetadataRefresh<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.books>['metadata']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.books>['metadata']['refresh']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.books>['metadata']['refresh']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.books>['metadata']['refresh']['post']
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
  const mutationDefaults = getPostApiV1BooksBookIdMetadataRefreshMutationOptions<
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

export function getApiV1BooksBookIdNextQueryKey(params: Parameters<typeof client.api.v1.books>[0]) {
  return ['api', '/api/v1/books/{bookId}/next', params] as const
}

export function getApiV1BooksBookIdNextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['next']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdNextQueryKey>
  >({
    queryKey: getApiV1BooksBookIdNextQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdNextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdNext<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['next']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['next']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdNextQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdPagesQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/pages', params] as const
}

export function getApiV1BooksBookIdPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['pages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdPagesQueryKey>
  >({
    queryKey: getApiV1BooksBookIdPagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdPagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdPagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdPagesPageNumberQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/books/{bookId}/pages/{pageNumber}', params, params2, keyArgs] as const
}

export function getApiV1BooksBookIdPagesPageNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdPagesPageNumberQueryKey>
  >({
    queryKey: getApiV1BooksBookIdPagesPageNumberQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .pages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdPagesPageNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPagesPageNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdPagesPageNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdPagesPageNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPagesPageNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdPagesPageNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdPagesPageNumberRawQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
) {
  return ['api', '/api/v1/books/{bookId}/pages/{pageNumber}/raw', params, params2] as const
}

export function getApiV1BooksBookIdPagesPageNumberRawQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdPagesPageNumberRawQueryKey>
  >({
    queryKey: getApiV1BooksBookIdPagesPageNumberRawQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .pages(params2)
        .raw.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdPagesPageNumberRaw<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPagesPageNumberRawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdPagesPageNumberRawQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdPagesPageNumberRaw<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPagesPageNumberRawQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['raw']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdPagesPageNumberRawQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdPagesPageNumberThumbnailQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
) {
  return ['api', '/api/v1/books/{bookId}/pages/{pageNumber}/thumbnail', params, params2] as const
}

export function getApiV1BooksBookIdPagesPageNumberThumbnailQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdPagesPageNumberThumbnailQueryKey>
  >({
    queryKey: getApiV1BooksBookIdPagesPageNumberThumbnailQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .pages(params2)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdPagesPageNumberThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPagesPageNumberThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdPagesPageNumberThumbnailQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdPagesPageNumberThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPagesPageNumberThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.books>['pages']>['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdPagesPageNumberThumbnailQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdPositionsQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/positions', params] as const
}

export function getApiV1BooksBookIdPositionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['positions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdPositionsQueryKey>
  >({
    queryKey: getApiV1BooksBookIdPositionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdPositions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['positions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdPositionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdPositions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['positions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['positions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdPositionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdPreviousQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/previous', params] as const
}

export function getApiV1BooksBookIdPreviousQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['previous']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdPreviousQueryKey>
  >({
    queryKey: getApiV1BooksBookIdPreviousQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .previous.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdPrevious<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPreviousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['previous']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdPreviousQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdPrevious<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['previous']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdPreviousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['previous']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdPreviousQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdProgressionQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/progression', params] as const
}

export function getApiV1BooksBookIdProgressionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['progression']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdProgressionQueryKey>
  >({
    queryKey: getApiV1BooksBookIdProgressionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .progression.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdProgression<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdProgressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['progression']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdProgressionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdProgression<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdProgressionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['progression']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdProgressionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1BooksBookIdProgressionMutationKey() {
  return ['api', '/api/v1/books/{bookId}/progression', 'PUT'] as const
}

export function getPutApiV1BooksBookIdProgressionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.books>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.books>['progression']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.books>['progression']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BooksBookIdProgressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books(params).progression.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BooksBookIdProgression<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['progression']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.books>['progression']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.books>['progression']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1BooksBookIdProgressionMutationOptions<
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

export function getDeleteApiV1BooksBookIdReadProgressMutationKey() {
  return ['api', '/api/v1/books/{bookId}/read-progress', 'DELETE'] as const
}

export function getDeleteApiV1BooksBookIdReadProgressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['read-progress']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.books>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['read-progress']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.books>['read-progress']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.books>['read-progress']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BooksBookIdReadProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .books(params)
        ['read-progress'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BooksBookIdReadProgress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['read-progress']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['read-progress']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.books>['read-progress']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.books>['read-progress']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1BooksBookIdReadProgressMutationOptions<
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

export function getPatchApiV1BooksBookIdReadProgressMutationKey() {
  return ['api', '/api/v1/books/{bookId}/read-progress', 'PATCH'] as const
}

export function getPatchApiV1BooksBookIdReadProgressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['read-progress']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.books>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['read-progress']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.books>['read-progress']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.books>['read-progress']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1BooksBookIdReadProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .books(params)
        ['read-progress'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1BooksBookIdReadProgress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['read-progress']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['read-progress']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.books>['read-progress']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.books>['read-progress']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1BooksBookIdReadProgressMutationOptions<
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

export function getApiV1BooksBookIdReadlistsQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/readlists', params] as const
}

export function getApiV1BooksBookIdReadlistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['readlists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdReadlistsQueryKey>
  >({
    queryKey: getApiV1BooksBookIdReadlistsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .readlists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdReadlists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdReadlistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['readlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdReadlistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdReadlists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['readlists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdReadlistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['readlists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdReadlistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdResourceResourceQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['resource']>[0],
) {
  return ['api', '/api/v1/books/{bookId}/resource/{resource}', params, params2] as const
}

export function getApiV1BooksBookIdResourceResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['resource']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdResourceResourceQueryKey>
  >({
    queryKey: getApiV1BooksBookIdResourceResourceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .resource(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdResourceResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['resource']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdResourceResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdResourceResourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdResourceResource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['resource']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdResourceResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['resource']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdResourceResourceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdThumbnailQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/thumbnail', params] as const
}

export function getApiV1BooksBookIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdThumbnailQueryKey>
  >({
    queryKey: getApiV1BooksBookIdThumbnailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BooksBookIdThumbnailsQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
) {
  return ['api', '/api/v1/books/{bookId}/thumbnails', params] as const
}

export function getApiV1BooksBookIdThumbnailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdThumbnailsQueryKey>
  >({
    queryKey: getApiV1BooksBookIdThumbnailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .thumbnails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdThumbnails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdThumbnailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdThumbnailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdThumbnails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdThumbnailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdThumbnailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1BooksBookIdThumbnailsMutationKey() {
  return ['api', '/api/v1/books/{bookId}/thumbnails', 'POST'] as const
}

export function getPostApiV1BooksBookIdThumbnailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.books>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BooksBookIdThumbnailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.books(params).thumbnails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BooksBookIdThumbnails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1BooksBookIdThumbnailsMutationOptions<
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

export function getApiV1BooksBookIdThumbnailsThumbnailIdQueryKey(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']>[0],
) {
  return ['api', '/api/v1/books/{bookId}/thumbnails/{thumbnailId}', params, params2] as const
}

export function getApiV1BooksBookIdThumbnailsThumbnailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BooksBookIdThumbnailsThumbnailIdQueryKey>
  >({
    queryKey: getApiV1BooksBookIdThumbnailsThumbnailIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .thumbnails(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BooksBookIdThumbnailsThumbnailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdThumbnailsThumbnailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1BooksBookIdThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BooksBookIdThumbnailsThumbnailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BooksBookIdThumbnailsThumbnailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1BooksBookIdThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1BooksBookIdThumbnailsThumbnailIdMutationKey() {
  return ['api', '/api/v1/books/{bookId}/thumbnails/{thumbnailId}', 'DELETE'] as const
}

export function getDeleteApiV1BooksBookIdThumbnailsThumbnailIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BooksBookIdThumbnailsThumbnailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .thumbnails(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BooksBookIdThumbnailsThumbnailId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['delete']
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
  const mutationDefaults = getDeleteApiV1BooksBookIdThumbnailsThumbnailIdMutationOptions<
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

export function getPutApiV1BooksBookIdThumbnailsThumbnailIdSelectedMutationKey() {
  return ['api', '/api/v1/books/{bookId}/thumbnails/{thumbnailId}/selected', 'PUT'] as const
}

export function getPutApiV1BooksBookIdThumbnailsThumbnailIdSelectedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['selected']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['selected']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['selected']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['selected']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BooksBookIdThumbnailsThumbnailIdSelectedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .books(params)
        .thumbnails(params2)
        .selected.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BooksBookIdThumbnailsThumbnailIdSelected<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['selected']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.books>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.books>['thumbnails']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['selected']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['selected']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.books>['thumbnails']>['selected']['put']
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
  const mutationDefaults = getPutApiV1BooksBookIdThumbnailsThumbnailIdSelectedMutationOptions<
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

export function getApiV1ClaimQueryKey() {
  return ['api', '/api/v1/claim'] as const
}

export function getApiV1ClaimQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.claim.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.claim.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.claim.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ClaimQueryKey>
  >({
    queryKey: getApiV1ClaimQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.claim.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Claim<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.claim.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.claim.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClaimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.claim.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ClaimQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Claim<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.claim.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.claim.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.claim.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClaimQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.claim.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ClaimQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ClaimMutationKey() {
  return ['api', '/api/v1/claim', 'POST'] as const
}

export function getPostApiV1ClaimMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.claim.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.claim.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.claim.post>[0]
      options: Parameters<typeof client.api.v1.claim.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.claim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Claim<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.claim.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.claim.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.claim.post>[0]
          options: Parameters<typeof client.api.v1.claim.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ClaimMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ClientSettingsGlobalMutationKey() {
  return ['api', '/api/v1/client-settings/global', 'DELETE'] as const
}

export function getDeleteApiV1ClientSettingsGlobalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['client-settings']['global']['delete']>[0]
      options?: Parameters<(typeof client.api.v1)['client-settings']['global']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ClientSettingsGlobalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['client-settings'].global.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ClientSettingsGlobal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['client-settings']['global']['delete']>[0]
          options?: Parameters<(typeof client.api.v1)['client-settings']['global']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ClientSettingsGlobalMutationOptions<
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

export function getPatchApiV1ClientSettingsGlobalMutationKey() {
  return ['api', '/api/v1/client-settings/global', 'PATCH'] as const
}

export function getPatchApiV1ClientSettingsGlobalMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['client-settings']['global']['patch']>[0]
      options?: Parameters<(typeof client.api.v1)['client-settings']['global']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1ClientSettingsGlobalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['client-settings'].global.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1ClientSettingsGlobal<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['client-settings']['global']['patch']>[0]
          options?: Parameters<(typeof client.api.v1)['client-settings']['global']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1ClientSettingsGlobalMutationOptions<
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

export function getApiV1ClientSettingsGlobalListQueryKey() {
  return ['api', '/api/v1/client-settings/global/list'] as const
}

export function getApiV1ClientSettingsGlobalListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['client-settings']['global']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ClientSettingsGlobalListQueryKey>
  >({
    queryKey: getApiV1ClientSettingsGlobalListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['client-settings'].global.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ClientSettingsGlobalList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClientSettingsGlobalListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['client-settings']['global']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ClientSettingsGlobalListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ClientSettingsGlobalList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-settings']['global']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClientSettingsGlobalListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['client-settings']['global']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ClientSettingsGlobalListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1ClientSettingsUserMutationKey() {
  return ['api', '/api/v1/client-settings/user', 'DELETE'] as const
}

export function getDeleteApiV1ClientSettingsUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['client-settings']['user']['delete']>[0]
      options?: Parameters<(typeof client.api.v1)['client-settings']['user']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ClientSettingsUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['client-settings'].user.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ClientSettingsUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['client-settings']['user']['delete']>[0]
          options?: Parameters<(typeof client.api.v1)['client-settings']['user']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ClientSettingsUserMutationOptions<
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

export function getPatchApiV1ClientSettingsUserMutationKey() {
  return ['api', '/api/v1/client-settings/user', 'PATCH'] as const
}

export function getPatchApiV1ClientSettingsUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['client-settings']['user']['patch']>[0]
      options?: Parameters<(typeof client.api.v1)['client-settings']['user']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1ClientSettingsUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['client-settings'].user.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1ClientSettingsUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['client-settings']['user']['patch']>[0]
          options?: Parameters<(typeof client.api.v1)['client-settings']['user']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1ClientSettingsUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ClientSettingsUserListQueryKey() {
  return ['api', '/api/v1/client-settings/user/list'] as const
}

export function getApiV1ClientSettingsUserListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['client-settings']['user']['list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ClientSettingsUserListQueryKey>
  >({
    queryKey: getApiV1ClientSettingsUserListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['client-settings'].user.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ClientSettingsUserList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClientSettingsUserListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['client-settings']['user']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ClientSettingsUserListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ClientSettingsUserList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['client-settings']['user']['list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClientSettingsUserListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['client-settings']['user']['list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ClientSettingsUserListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CollectionsQueryKey(
  options?: Parameters<typeof client.api.v1.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/collections', keyArgs] as const
}

export function getApiV1CollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CollectionsQueryKey>
  >({
    queryKey: getApiV1CollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Collections<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1CollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Collections<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1CollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1CollectionsMutationKey() {
  return ['api', '/api/v1/collections', 'POST'] as const
}

export function getPostApiV1CollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.collections.post>[0]
      options?: Parameters<typeof client.api.v1.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Collections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.collections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.collections.post>[0]
          options?: Parameters<typeof client.api.v1.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CollectionsIdQueryKey(
  params: Parameters<typeof client.api.v1.collections>[0],
) {
  return ['api', '/api/v1/collections/{id}', params] as const
}

export function getApiV1CollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CollectionsIdQueryKey>
  >({
    queryKey: getApiV1CollectionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1CollectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1CollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1CollectionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1CollectionsIdMutationKey() {
  return ['api', '/api/v1/collections/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1CollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiV1CollectionsIdMutationKey() {
  return ['api', '/api/v1/collections/{id}', 'PATCH'] as const
}

export function getPatchApiV1CollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1CollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.collections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1CollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1CollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1CollectionsIdSeriesQueryKey(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/collections/{id}/series', params, keyArgs] as const
}

export function getApiV1CollectionsIdSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CollectionsIdSeriesQueryKey>
  >({
    queryKey: getApiV1CollectionsIdSeriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .collections(params)
        .series.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CollectionsIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CollectionsIdSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CollectionsIdSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CollectionsIdSeriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CollectionsIdThumbnailQueryKey(
  params: Parameters<typeof client.api.v1.collections>[0],
) {
  return ['api', '/api/v1/collections/{id}/thumbnail', params] as const
}

export function getApiV1CollectionsIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CollectionsIdThumbnailQueryKey>
  >({
    queryKey: getApiV1CollectionsIdThumbnailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .collections(params)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CollectionsIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CollectionsIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CollectionsIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CollectionsIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CollectionsIdThumbnailsQueryKey(
  params: Parameters<typeof client.api.v1.collections>[0],
) {
  return ['api', '/api/v1/collections/{id}/thumbnails', params] as const
}

export function getApiV1CollectionsIdThumbnailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CollectionsIdThumbnailsQueryKey>
  >({
    queryKey: getApiV1CollectionsIdThumbnailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .collections(params)
        .thumbnails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CollectionsIdThumbnails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdThumbnailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CollectionsIdThumbnailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CollectionsIdThumbnails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdThumbnailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CollectionsIdThumbnailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1CollectionsIdThumbnailsMutationKey() {
  return ['api', '/api/v1/collections/{id}/thumbnails', 'POST'] as const
}

export function getPostApiV1CollectionsIdThumbnailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CollectionsIdThumbnailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.collections(params).thumbnails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CollectionsIdThumbnails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.collections>['thumbnails']['post']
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
  const mutationDefaults = getPostApiV1CollectionsIdThumbnailsMutationOptions<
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

export function getApiV1CollectionsIdThumbnailsThumbnailIdQueryKey(
  params: Parameters<typeof client.api.v1.collections>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']>[0],
) {
  return ['api', '/api/v1/collections/{id}/thumbnails/{thumbnailId}', params, params2] as const
}

export function getApiV1CollectionsIdThumbnailsThumbnailIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CollectionsIdThumbnailsThumbnailIdQueryKey>
  >({
    queryKey: getApiV1CollectionsIdThumbnailsThumbnailIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .collections(params)
        .thumbnails(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CollectionsIdThumbnailsThumbnailId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdThumbnailsThumbnailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CollectionsIdThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CollectionsIdThumbnailsThumbnailId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CollectionsIdThumbnailsThumbnailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CollectionsIdThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1CollectionsIdThumbnailsThumbnailIdMutationKey() {
  return ['api', '/api/v1/collections/{id}/thumbnails/{thumbnailId}', 'DELETE'] as const
}

export function getDeleteApiV1CollectionsIdThumbnailsThumbnailIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CollectionsIdThumbnailsThumbnailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .collections(params)
        .thumbnails(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CollectionsIdThumbnailsThumbnailId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['delete']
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
  const mutationDefaults = getDeleteApiV1CollectionsIdThumbnailsThumbnailIdMutationOptions<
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

export function getPutApiV1CollectionsIdThumbnailsThumbnailIdSelectedMutationKey() {
  return ['api', '/api/v1/collections/{id}/thumbnails/{thumbnailId}/selected', 'PUT'] as const
}

export function getPutApiV1CollectionsIdThumbnailsThumbnailIdSelectedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['selected']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['selected']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['selected']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['selected']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CollectionsIdThumbnailsThumbnailIdSelectedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .collections(params)
        .thumbnails(params2)
        .selected.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CollectionsIdThumbnailsThumbnailIdSelected<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.collections>['thumbnails']>['selected']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.collections>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.collections>['thumbnails']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.collections>['thumbnails']
              >['selected']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.collections>['thumbnails']
            >['selected']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.collections>['thumbnails']
            >['selected']['put']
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
  const mutationDefaults = getPutApiV1CollectionsIdThumbnailsThumbnailIdSelectedMutationOptions<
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

export function getPostApiV1FilesystemMutationKey() {
  return ['api', '/api/v1/filesystem', 'POST'] as const
}

export function getPostApiV1FilesystemMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filesystem.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.filesystem.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.filesystem.post>[0]
      options?: Parameters<typeof client.api.v1.filesystem.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FilesystemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.filesystem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Filesystem<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.filesystem.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.filesystem.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.filesystem.post>[0]
          options?: Parameters<typeof client.api.v1.filesystem.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1FilesystemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1FontsFamiliesQueryKey() {
  return ['api', '/api/v1/fonts/families'] as const
}

export function getApiV1FontsFamiliesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.fonts.families.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FontsFamiliesQueryKey>
  >({
    queryKey: getApiV1FontsFamiliesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.fonts.families.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FontsFamilies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FontsFamiliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.fonts.families.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1FontsFamiliesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1FontsFamilies<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.fonts.families.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FontsFamiliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.fonts.families.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1FontsFamiliesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1FontsResourceFontFamilyCssQueryKey(
  params: Parameters<typeof client.api.v1.fonts.resource>[0],
) {
  return ['api', '/api/v1/fonts/resource/{fontFamily}/css', params] as const
}

export function getApiV1FontsResourceFontFamilyCssQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.fonts.resource>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FontsResourceFontFamilyCssQueryKey>
  >({
    queryKey: getApiV1FontsResourceFontFamilyCssQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.fonts
        .resource(params)
        .css.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FontsResourceFontFamilyCss<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.fonts.resource>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FontsResourceFontFamilyCssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1FontsResourceFontFamilyCssQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1FontsResourceFontFamilyCss<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.fonts.resource>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FontsResourceFontFamilyCssQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.fonts.resource>['css']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1FontsResourceFontFamilyCssQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1FontsResourceFontFamilyFontFileQueryKey(
  params: Parameters<typeof client.api.v1.fonts.resource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.fonts.resource>>[0],
) {
  return ['api', '/api/v1/fonts/resource/{fontFamily}/{fontFile}', params, params2] as const
}

export function getApiV1FontsResourceFontFamilyFontFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.fonts.resource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.fonts.resource>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FontsResourceFontFamilyFontFileQueryKey>
  >({
    queryKey: getApiV1FontsResourceFontFamilyFontFileQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.fonts
        .resource(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FontsResourceFontFamilyFontFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.fonts.resource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.fonts.resource>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FontsResourceFontFamilyFontFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1FontsResourceFontFamilyFontFileQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1FontsResourceFontFamilyFontFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.fonts.resource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.fonts.resource>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FontsResourceFontFamilyFontFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.fonts.resource>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1FontsResourceFontFamilyFontFileQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1GenresQueryKey(options?: Parameters<typeof client.api.v1.genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/genres', keyArgs] as const
}

export function getApiV1GenresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.genres.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.genres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.genres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GenresQueryKey>
  >({
    queryKey: getApiV1GenresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Genres<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1GenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Genres<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1GenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1HistoryQueryKey(options?: Parameters<typeof client.api.v1.history.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history', keyArgs] as const
}

export function getApiV1HistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1HistoryQueryKey>
  >({
    queryKey: getApiV1HistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1History<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1HistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1HistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1History<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.history.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1HistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1HistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LanguagesQueryKey(
  options?: Parameters<typeof client.api.v1.languages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/languages', keyArgs] as const
}

export function getApiV1LanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LanguagesQueryKey>
  >({
    queryKey: getApiV1LanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Languages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Languages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1LibrariesQueryKey() {
  return ['api', '/api/v1/libraries'] as const
}

export function getApiV1LibrariesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.libraries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.libraries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.libraries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LibrariesQueryKey>
  >({
    queryKey: getApiV1LibrariesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.libraries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Libraries<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.libraries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.libraries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LibrariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.libraries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1LibrariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Libraries<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.libraries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.libraries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.libraries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LibrariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.libraries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1LibrariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1LibrariesMutationKey() {
  return ['api', '/api/v1/libraries', 'POST'] as const
}

export function getPostApiV1LibrariesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.libraries.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.libraries.post>[0]
      options?: Parameters<typeof client.api.v1.libraries.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LibrariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.libraries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Libraries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.libraries.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.libraries.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.libraries.post>[0]
          options?: Parameters<typeof client.api.v1.libraries.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LibrariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LibrariesLibraryIdQueryKey(
  params: Parameters<typeof client.api.v1.libraries>[0],
) {
  return ['api', '/api/v1/libraries/{libraryId}', params] as const
}

export function getApiV1LibrariesLibraryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.libraries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LibrariesLibraryIdQueryKey>
  >({
    queryKey: getApiV1LibrariesLibraryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .libraries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LibrariesLibraryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LibrariesLibraryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.libraries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1LibrariesLibraryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1LibrariesLibraryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LibrariesLibraryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.libraries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1LibrariesLibraryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1LibrariesLibraryIdMutationKey() {
  return ['api', '/api/v1/libraries/{libraryId}', 'PUT'] as const
}

export function getPutApiV1LibrariesLibraryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.libraries>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.libraries>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1LibrariesLibraryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.libraries(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.libraries>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.libraries>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1LibrariesLibraryIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1LibrariesLibraryIdMutationKey() {
  return ['api', '/api/v1/libraries/{libraryId}', 'DELETE'] as const
}

export function getDeleteApiV1LibrariesLibraryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.libraries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.libraries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LibrariesLibraryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.libraries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.libraries>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.libraries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1LibrariesLibraryIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiV1LibrariesLibraryIdMutationKey() {
  return ['api', '/api/v1/libraries/{libraryId}', 'PATCH'] as const
}

export function getPatchApiV1LibrariesLibraryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.libraries>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.libraries>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1LibrariesLibraryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.libraries(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1LibrariesLibraryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.libraries>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.libraries>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1LibrariesLibraryIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1LibrariesLibraryIdAnalyzeMutationKey() {
  return ['api', '/api/v1/libraries/{libraryId}/analyze', 'POST'] as const
}

export function getPostApiV1LibrariesLibraryIdAnalyzeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['analyze']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.libraries>['analyze']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.libraries>['analyze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LibrariesLibraryIdAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.libraries(params).analyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LibrariesLibraryIdAnalyze<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['analyze']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.libraries>['analyze']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.libraries>['analyze']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LibrariesLibraryIdAnalyzeMutationOptions<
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

export function getPostApiV1LibrariesLibraryIdEmptyTrashMutationKey() {
  return ['api', '/api/v1/libraries/{libraryId}/empty-trash', 'POST'] as const
}

export function getPostApiV1LibrariesLibraryIdEmptyTrashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['empty-trash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['empty-trash']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.libraries>['empty-trash']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.libraries>['empty-trash']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LibrariesLibraryIdEmptyTrashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .libraries(params)
        ['empty-trash'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LibrariesLibraryIdEmptyTrash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['empty-trash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['empty-trash']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.libraries>['empty-trash']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.libraries>['empty-trash']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LibrariesLibraryIdEmptyTrashMutationOptions<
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

export function getPostApiV1LibrariesLibraryIdMetadataRefreshMutationKey() {
  return ['api', '/api/v1/libraries/{libraryId}/metadata/refresh', 'POST'] as const
}

export function getPostApiV1LibrariesLibraryIdMetadataRefreshMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.libraries>['metadata']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.libraries>['metadata']['refresh']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.libraries>['metadata']['refresh']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.libraries>['metadata']['refresh']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LibrariesLibraryIdMetadataRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .libraries(params)
        .metadata.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LibrariesLibraryIdMetadataRefresh<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.libraries>['metadata']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.libraries>['metadata']['refresh']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.libraries>['metadata']['refresh']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.libraries>['metadata']['refresh']['post']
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
  const mutationDefaults = getPostApiV1LibrariesLibraryIdMetadataRefreshMutationOptions<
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

export function getPostApiV1LibrariesLibraryIdScanMutationKey() {
  return ['api', '/api/v1/libraries/{libraryId}/scan', 'POST'] as const
}

export function getPostApiV1LibrariesLibraryIdScanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.libraries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['scan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.libraries>['scan']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.libraries>['scan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LibrariesLibraryIdScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.libraries(params).scan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LibrariesLibraryIdScan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['scan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.libraries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.libraries>['scan']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.libraries>['scan']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.libraries>['scan']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LibrariesLibraryIdScanMutationOptions<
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

export function getApiV1LoginSetCookieQueryKey() {
  return ['api', '/api/v1/login/set-cookie'] as const
}

export function getApiV1LoginSetCookieQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.login)['set-cookie']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LoginSetCookieQueryKey>
  >({
    queryKey: getApiV1LoginSetCookieQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.login['set-cookie'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1LoginSetCookie<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LoginSetCookieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.login)['set-cookie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1LoginSetCookieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1LoginSetCookie<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.login)['set-cookie']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1LoginSetCookieQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.login)['set-cookie']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1LoginSetCookieQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1Oauth2ProvidersQueryKey() {
  return ['api', '/api/v1/oauth2/providers'] as const
}

export function getApiV1Oauth2ProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.oauth2.providers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1Oauth2ProvidersQueryKey>
  >({
    queryKey: getApiV1Oauth2ProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.oauth2.providers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Oauth2Providers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1Oauth2ProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.oauth2.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1Oauth2ProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Oauth2Providers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.oauth2.providers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1Oauth2ProvidersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.oauth2.providers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1Oauth2ProvidersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1PageHashesQueryKey(
  options?: Parameters<(typeof client.api.v1)['page-hashes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/page-hashes', keyArgs] as const
}

export function getApiV1PageHashesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['page-hashes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PageHashesQueryKey>
  >({
    queryKey: getApiV1PageHashesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['page-hashes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PageHashes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['page-hashes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PageHashesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PageHashes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['page-hashes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PageHashesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1PageHashesMutationKey() {
  return ['api', '/api/v1/page-hashes', 'PUT'] as const
}

export function getPutApiV1PageHashesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['page-hashes']['put']>[0]
      options?: Parameters<(typeof client.api.v1)['page-hashes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PageHashesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['page-hashes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PageHashes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['page-hashes']['put']>[0]
          options?: Parameters<(typeof client.api.v1)['page-hashes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1PageHashesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PageHashesUnknownQueryKey(
  options?: Parameters<(typeof client.api.v1)['page-hashes']['unknown']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/page-hashes/unknown', keyArgs] as const
}

export function getApiV1PageHashesUnknownQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['page-hashes']['unknown']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PageHashesUnknownQueryKey>
  >({
    queryKey: getApiV1PageHashesUnknownQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['page-hashes'].unknown.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PageHashesUnknown<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesUnknownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['page-hashes']['unknown']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PageHashesUnknownQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1PageHashesUnknown<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesUnknownQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['page-hashes']['unknown']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PageHashesUnknownQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1PageHashesUnknownPageHashThumbnailQueryKey(
  params: Parameters<(typeof client.api.v1)['page-hashes']['unknown']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/page-hashes/unknown/{pageHash}/thumbnail', params, keyArgs] as const
}

export function getApiV1PageHashesUnknownPageHashThumbnailQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']['unknown']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PageHashesUnknownPageHashThumbnailQueryKey>
  >({
    queryKey: getApiV1PageHashesUnknownPageHashThumbnailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['page-hashes']
        .unknown(params)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PageHashesUnknownPageHashThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']['unknown']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesUnknownPageHashThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PageHashesUnknownPageHashThumbnailQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PageHashesUnknownPageHashThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']['unknown']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesUnknownPageHashThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['page-hashes']['unknown']>['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PageHashesUnknownPageHashThumbnailQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1PageHashesPageHashQueryKey(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/page-hashes/{pageHash}', params, keyArgs] as const
}

export function getApiV1PageHashesPageHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PageHashesPageHashQueryKey>
  >({
    queryKey: getApiV1PageHashesPageHashQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['page-hashes'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PageHashesPageHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesPageHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PageHashesPageHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PageHashesPageHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesPageHashQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PageHashesPageHashQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1PageHashesPageHashDeleteAllMutationKey() {
  return ['api', '/api/v1/page-hashes/{pageHash}/delete-all', 'POST'] as const
}

export function getPostApiV1PageHashesPageHashDeleteAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-all']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['page-hashes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-all']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-all']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['page-hashes']>['delete-all']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PageHashesPageHashDeleteAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['page-hashes'](params)['delete-all'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PageHashesPageHashDeleteAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-all']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-all']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['page-hashes']>['delete-all']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['page-hashes']>['delete-all']['post']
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
  const mutationDefaults = getPostApiV1PageHashesPageHashDeleteAllMutationOptions<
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

export function getPostApiV1PageHashesPageHashDeleteMatchMutationKey() {
  return ['api', '/api/v1/page-hashes/{pageHash}/delete-match', 'POST'] as const
}

export function getPostApiV1PageHashesPageHashDeleteMatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-match']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['page-hashes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-match']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-match']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['page-hashes']>['delete-match']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PageHashesPageHashDeleteMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['page-hashes'](params)['delete-match'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PageHashesPageHashDeleteMatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-match']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['delete-match']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.v1)['page-hashes']>['delete-match']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['page-hashes']>['delete-match']['post']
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
  const mutationDefaults = getPostApiV1PageHashesPageHashDeleteMatchMutationOptions<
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

export function getApiV1PageHashesPageHashThumbnailQueryKey(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
) {
  return ['api', '/api/v1/page-hashes/{pageHash}/thumbnail', params] as const
}

export function getApiV1PageHashesPageHashThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PageHashesPageHashThumbnailQueryKey>
  >({
    queryKey: getApiV1PageHashesPageHashThumbnailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['page-hashes'](params).thumbnail.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PageHashesPageHashThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesPageHashThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PageHashesPageHashThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PageHashesPageHashThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['page-hashes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PageHashesPageHashThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['page-hashes']>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PageHashesPageHashThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1PublishersQueryKey(
  options?: Parameters<typeof client.api.v1.publishers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/publishers', keyArgs] as const
}

export function getApiV1PublishersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.publishers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.publishers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.publishers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.publishers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PublishersQueryKey>
  >({
    queryKey: getApiV1PublishersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.publishers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Publishers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.publishers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.publishers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.publishers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PublishersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.publishers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PublishersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Publishers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.publishers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.publishers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.publishers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PublishersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.publishers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PublishersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ReadlistsQueryKey(
  options?: Parameters<typeof client.api.v1.readlists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/readlists', keyArgs] as const
}

export function getApiV1ReadlistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.readlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.readlists.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.readlists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.readlists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsQueryKey>
  >({
    queryKey: getApiV1ReadlistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.readlists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Readlists<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.readlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.readlists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.readlists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.readlists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ReadlistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Readlists<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.readlists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.readlists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.readlists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.readlists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ReadlistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ReadlistsMutationKey() {
  return ['api', '/api/v1/readlists', 'POST'] as const
}

export function getPostApiV1ReadlistsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.readlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.readlists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.readlists.post>[0]
      options?: Parameters<typeof client.api.v1.readlists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReadlistsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.readlists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Readlists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.readlists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.readlists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.readlists.post>[0]
          options?: Parameters<typeof client.api.v1.readlists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ReadlistsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReadlistsMatchComicrackMutationKey() {
  return ['api', '/api/v1/readlists/match/comicrack', 'POST'] as const
}

export function getPostApiV1ReadlistsMatchComicrackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.readlists.match.comicrack.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.readlists.match.comicrack.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.readlists.match.comicrack.post>[0]
      options?: Parameters<typeof client.api.v1.readlists.match.comicrack.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReadlistsMatchComicrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.readlists.match.comicrack.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReadlistsMatchComicrack<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.readlists.match.comicrack.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.readlists.match.comicrack.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.readlists.match.comicrack.post>[0]
          options?: Parameters<typeof client.api.v1.readlists.match.comicrack.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ReadlistsMatchComicrackMutationOptions<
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

export function getApiV1ReadlistsIdQueryKey(params: Parameters<typeof client.api.v1.readlists>[0]) {
  return ['api', '/api/v1/readlists/{id}', params] as const
}

export function getApiV1ReadlistsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.readlists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ReadlistsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ReadlistsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1ReadlistsIdMutationKey() {
  return ['api', '/api/v1/readlists/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ReadlistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.readlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.readlists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.readlists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ReadlistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.readlists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ReadlistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.readlists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.readlists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ReadlistsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1ReadlistsIdMutationKey() {
  return ['api', '/api/v1/readlists/{id}', 'PATCH'] as const
}

export function getPatchApiV1ReadlistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.readlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.readlists>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.readlists>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1ReadlistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.readlists(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1ReadlistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.readlists>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.readlists>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1ReadlistsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ReadlistsIdBooksQueryKey(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.readlists>['books']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/readlists/{id}/books', params, keyArgs] as const
}

export function getApiV1ReadlistsIdBooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.readlists>['books']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdBooksQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdBooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .books.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsIdBooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdBooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['books']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ReadlistsIdBooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsIdBooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdBooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['books']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ReadlistsIdBooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ReadlistsIdBooksBookIdNextQueryKey(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['books']>[0],
) {
  return ['api', '/api/v1/readlists/{id}/books/{bookId}/next', params, params2] as const
}

export function getApiV1ReadlistsIdBooksBookIdNextQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['books']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdBooksBookIdNextQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdBooksBookIdNextQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .books(params2)
        .next.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsIdBooksBookIdNext<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['books']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdBooksBookIdNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ReadlistsIdBooksBookIdNextQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsIdBooksBookIdNext<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['books']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdBooksBookIdNextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['next']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ReadlistsIdBooksBookIdNextQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ReadlistsIdBooksBookIdPreviousQueryKey(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['books']>[0],
) {
  return ['api', '/api/v1/readlists/{id}/books/{bookId}/previous', params, params2] as const
}

export function getApiV1ReadlistsIdBooksBookIdPreviousQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['books']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdBooksBookIdPreviousQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdBooksBookIdPreviousQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .books(params2)
        .previous.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsIdBooksBookIdPrevious<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['books']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdBooksBookIdPreviousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ReadlistsIdBooksBookIdPreviousQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsIdBooksBookIdPrevious<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['books']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdBooksBookIdPreviousQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['books']>['previous']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ReadlistsIdBooksBookIdPreviousQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ReadlistsIdFileQueryKey(
  params: Parameters<typeof client.api.v1.readlists>[0],
) {
  return ['api', '/api/v1/readlists/{id}/file', params] as const
}

export function getApiV1ReadlistsIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.readlists>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdFileQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ReadlistsIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ReadlistsIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ReadlistsIdReadProgressTachiyomiQueryKey(
  params: Parameters<typeof client.api.v1.readlists>[0],
) {
  return ['api', '/api/v1/readlists/{id}/read-progress/tachiyomi', params] as const
}

export function getApiV1ReadlistsIdReadProgressTachiyomiQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdReadProgressTachiyomiQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdReadProgressTachiyomiQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        ['read-progress'].tachiyomi.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsIdReadProgressTachiyomi<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdReadProgressTachiyomiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ReadlistsIdReadProgressTachiyomiQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsIdReadProgressTachiyomi<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdReadProgressTachiyomiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ReadlistsIdReadProgressTachiyomiQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1ReadlistsIdReadProgressTachiyomiMutationKey() {
  return ['api', '/api/v1/readlists/{id}/read-progress/tachiyomi', 'PUT'] as const
}

export function getPutApiV1ReadlistsIdReadProgressTachiyomiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.readlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ReadlistsIdReadProgressTachiyomiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        ['read-progress'].tachiyomi.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ReadlistsIdReadProgressTachiyomi<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.readlists>['read-progress']['tachiyomi']['put']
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
  const mutationDefaults = getPutApiV1ReadlistsIdReadProgressTachiyomiMutationOptions<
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

export function getApiV1ReadlistsIdThumbnailQueryKey(
  params: Parameters<typeof client.api.v1.readlists>[0],
) {
  return ['api', '/api/v1/readlists/{id}/thumbnail', params] as const
}

export function getApiV1ReadlistsIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdThumbnailQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdThumbnailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ReadlistsIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ReadlistsIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ReadlistsIdThumbnailsQueryKey(
  params: Parameters<typeof client.api.v1.readlists>[0],
) {
  return ['api', '/api/v1/readlists/{id}/thumbnails', params] as const
}

export function getApiV1ReadlistsIdThumbnailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdThumbnailsQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdThumbnailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .thumbnails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsIdThumbnails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdThumbnailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ReadlistsIdThumbnailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsIdThumbnails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdThumbnailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ReadlistsIdThumbnailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ReadlistsIdThumbnailsMutationKey() {
  return ['api', '/api/v1/readlists/{id}/thumbnails', 'POST'] as const
}

export function getPostApiV1ReadlistsIdThumbnailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.readlists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReadlistsIdThumbnailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.readlists(params).thumbnails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReadlistsIdThumbnails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ReadlistsIdThumbnailsMutationOptions<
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

export function getApiV1ReadlistsIdThumbnailsThumbnailIdQueryKey(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']>[0],
) {
  return ['api', '/api/v1/readlists/{id}/thumbnails/{thumbnailId}', params, params2] as const
}

export function getApiV1ReadlistsIdThumbnailsThumbnailIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReadlistsIdThumbnailsThumbnailIdQueryKey>
  >({
    queryKey: getApiV1ReadlistsIdThumbnailsThumbnailIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .thumbnails(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ReadlistsIdThumbnailsThumbnailId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdThumbnailsThumbnailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ReadlistsIdThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ReadlistsIdThumbnailsThumbnailId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReadlistsIdThumbnailsThumbnailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ReadlistsIdThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1ReadlistsIdThumbnailsThumbnailIdMutationKey() {
  return ['api', '/api/v1/readlists/{id}/thumbnails/{thumbnailId}', 'DELETE'] as const
}

export function getDeleteApiV1ReadlistsIdThumbnailsThumbnailIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ReadlistsIdThumbnailsThumbnailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .thumbnails(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ReadlistsIdThumbnailsThumbnailId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['delete']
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
  const mutationDefaults = getDeleteApiV1ReadlistsIdThumbnailsThumbnailIdMutationOptions<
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

export function getPutApiV1ReadlistsIdThumbnailsThumbnailIdSelectedMutationKey() {
  return ['api', '/api/v1/readlists/{id}/thumbnails/{thumbnailId}/selected', 'PUT'] as const
}

export function getPutApiV1ReadlistsIdThumbnailsThumbnailIdSelectedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['selected']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['selected']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['selected']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['selected']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ReadlistsIdThumbnailsThumbnailIdSelectedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .readlists(params)
        .thumbnails(params2)
        .selected.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ReadlistsIdThumbnailsThumbnailIdSelected<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['selected']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.readlists>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.readlists>['thumbnails']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.readlists>['thumbnails']
              >['selected']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['selected']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.readlists>['thumbnails']>['selected']['put']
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
  const mutationDefaults = getPutApiV1ReadlistsIdThumbnailsThumbnailIdSelectedMutationOptions<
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

export function getApiV1ReleasesQueryKey() {
  return ['api', '/api/v1/releases'] as const
}

export function getApiV1ReleasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releases.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.releases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.releases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReleasesQueryKey>
  >({
    queryKey: getApiV1ReleasesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.releases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Releases<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.releases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Releases<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.releases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.releases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.releases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ReleasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.releases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ReleasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SeriesQueryKey(options?: Parameters<typeof client.api.v1.series.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/series', keyArgs] as const
}

export function getApiV1SeriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesQueryKey>
  >({
    queryKey: getApiV1SeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Series<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Series<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SeriesAlphabeticalGroupsQueryKey(
  options?: Parameters<(typeof client.api.v1.series)['alphabetical-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/series/alphabetical-groups', keyArgs] as const
}

export function getApiV1SeriesAlphabeticalGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.series)['alphabetical-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesAlphabeticalGroupsQueryKey>
  >({
    queryKey: getApiV1SeriesAlphabeticalGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.series['alphabetical-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesAlphabeticalGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesAlphabeticalGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.series)['alphabetical-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SeriesAlphabeticalGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesAlphabeticalGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.series)['alphabetical-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesAlphabeticalGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.series)['alphabetical-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SeriesAlphabeticalGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1SeriesLatestQueryKey(
  options?: Parameters<typeof client.api.v1.series.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/series/latest', keyArgs] as const
}

export function getApiV1SeriesLatestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.series.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.series.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesLatestQueryKey>
  >({
    queryKey: getApiV1SeriesLatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.series.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.series.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SeriesLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesLatest<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.series.latest.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SeriesLatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1SeriesListMutationKey() {
  return ['api', '/api/v1/series/list', 'POST'] as const
}

export function getPostApiV1SeriesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.series.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.series.list.post>[0]
      options?: Parameters<typeof client.api.v1.series.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SeriesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.series.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SeriesList<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.series.list.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.series.list.post>[0]
          options?: Parameters<typeof client.api.v1.series.list.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SeriesListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SeriesListAlphabeticalGroupsMutationKey() {
  return ['api', '/api/v1/series/list/alphabetical-groups', 'POST'] as const
}

export function getPostApiV1SeriesListAlphabeticalGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.series.list)['alphabetical-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.series.list)['alphabetical-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.series.list)['alphabetical-groups']['post']>[0]
      options?: Parameters<(typeof client.api.v1.series.list)['alphabetical-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SeriesListAlphabeticalGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.series.list['alphabetical-groups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SeriesListAlphabeticalGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.series.list)['alphabetical-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.series.list)['alphabetical-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1.series.list)['alphabetical-groups']['post']>[0]
          options?: Parameters<(typeof client.api.v1.series.list)['alphabetical-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SeriesListAlphabeticalGroupsMutationOptions<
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

export function getApiV1SeriesNewQueryKey(
  options?: Parameters<typeof client.api.v1.series.new.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/series/new', keyArgs] as const
}

export function getApiV1SeriesNewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.new.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.new.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.series.new.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.series.new.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesNewQueryKey>
  >({
    queryKey: getApiV1SeriesNewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.series.new.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesNew<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.new.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.new.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.series.new.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.new.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SeriesNewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesNew<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.new.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.new.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.series.new.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.new.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SeriesNewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SeriesReleaseDatesQueryKey(
  options?: Parameters<(typeof client.api.v1.series)['release-dates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/series/release-dates', keyArgs] as const
}

export function getApiV1SeriesReleaseDatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.series)['release-dates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesReleaseDatesQueryKey>
  >({
    queryKey: getApiV1SeriesReleaseDatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.series['release-dates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesReleaseDates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesReleaseDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.series)['release-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SeriesReleaseDatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesReleaseDates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1.series)['release-dates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesReleaseDatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.series)['release-dates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SeriesReleaseDatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SeriesUpdatedQueryKey(
  options?: Parameters<typeof client.api.v1.series.updated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/series/updated', keyArgs] as const
}

export function getApiV1SeriesUpdatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.updated.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.series.updated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.series.updated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesUpdatedQueryKey>
  >({
    queryKey: getApiV1SeriesUpdatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.series.updated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.updated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.series.updated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SeriesUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.series.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.series.updated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.series.updated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.series.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SeriesUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SeriesSeriesIdQueryKey(params: Parameters<typeof client.api.v1.series>[0]) {
  return ['api', '/api/v1/series/{seriesId}', params] as const
}

export function getApiV1SeriesSeriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.series>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesSeriesIdQueryKey>
  >({
    queryKey: getApiV1SeriesSeriesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SeriesSeriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SeriesSeriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1SeriesSeriesIdAnalyzeMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/analyze', 'POST'] as const
}

export function getPostApiV1SeriesSeriesIdAnalyzeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['analyze']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.series>['analyze']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.series>['analyze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SeriesSeriesIdAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.series(params).analyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SeriesSeriesIdAnalyze<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['analyze']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.series>['analyze']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.series>['analyze']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SeriesSeriesIdAnalyzeMutationOptions<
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

export function getApiV1SeriesSeriesIdBooksQueryKey(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.series>['books']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/series/{seriesId}/books', params, keyArgs] as const
}

export function getApiV1SeriesSeriesIdBooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.series>['books']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesSeriesIdBooksQueryKey>
  >({
    queryKey: getApiV1SeriesSeriesIdBooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .books.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesSeriesIdBooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdBooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['books']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SeriesSeriesIdBooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesSeriesIdBooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['books']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdBooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['books']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SeriesSeriesIdBooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1SeriesSeriesIdCollectionsQueryKey(
  params: Parameters<typeof client.api.v1.series>[0],
) {
  return ['api', '/api/v1/series/{seriesId}/collections', params] as const
}

export function getApiV1SeriesSeriesIdCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.series>['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesSeriesIdCollectionsQueryKey>
  >({
    queryKey: getApiV1SeriesSeriesIdCollectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesSeriesIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SeriesSeriesIdCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesSeriesIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SeriesSeriesIdCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1SeriesSeriesIdFileQueryKey(
  params: Parameters<typeof client.api.v1.series>[0],
) {
  return ['api', '/api/v1/series/{seriesId}/file', params] as const
}

export function getApiV1SeriesSeriesIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.series>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesSeriesIdFileQueryKey>
  >({
    queryKey: getApiV1SeriesSeriesIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesSeriesIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SeriesSeriesIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesSeriesIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SeriesSeriesIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1SeriesSeriesIdFileMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/file', 'DELETE'] as const
}

export function getDeleteApiV1SeriesSeriesIdFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.series>['file']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.series>['file']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SeriesSeriesIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.series(params).file.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SeriesSeriesIdFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['file']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.series>['file']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.series>['file']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1SeriesSeriesIdFileMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiV1SeriesSeriesIdMetadataMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/metadata', 'PATCH'] as const
}

export function getPatchApiV1SeriesSeriesIdMetadataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['metadata']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.series>['metadata']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.series>['metadata']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1SeriesSeriesIdMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.series(params).metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1SeriesSeriesIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['metadata']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['metadata']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.series>['metadata']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.series>['metadata']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1SeriesSeriesIdMetadataMutationOptions<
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

export function getPostApiV1SeriesSeriesIdMetadataRefreshMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/metadata/refresh', 'POST'] as const
}

export function getPostApiV1SeriesSeriesIdMetadataRefreshMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.series>['metadata']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['metadata']['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.series>['metadata']['refresh']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.series>['metadata']['refresh']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SeriesSeriesIdMetadataRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .metadata.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SeriesSeriesIdMetadataRefresh<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.series>['metadata']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.series>['metadata']['refresh']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.series>['metadata']['refresh']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.series>['metadata']['refresh']['post']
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
  const mutationDefaults = getPostApiV1SeriesSeriesIdMetadataRefreshMutationOptions<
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

export function getPostApiV1SeriesSeriesIdReadProgressMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/read-progress', 'POST'] as const
}

export function getPostApiV1SeriesSeriesIdReadProgressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['read-progress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['read-progress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.series>['read-progress']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.series>['read-progress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SeriesSeriesIdReadProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .series(params)
        ['read-progress'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SeriesSeriesIdReadProgress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['read-progress']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['read-progress']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.series>['read-progress']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.series>['read-progress']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SeriesSeriesIdReadProgressMutationOptions<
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

export function getDeleteApiV1SeriesSeriesIdReadProgressMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/read-progress', 'DELETE'] as const
}

export function getDeleteApiV1SeriesSeriesIdReadProgressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.series>['read-progress']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['read-progress']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.series>['read-progress']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.series>['read-progress']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SeriesSeriesIdReadProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .series(params)
        ['read-progress'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SeriesSeriesIdReadProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.series>['read-progress']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['read-progress']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.series>['read-progress']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.series>['read-progress']['delete']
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
  const mutationDefaults = getDeleteApiV1SeriesSeriesIdReadProgressMutationOptions<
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

export function getApiV1SeriesSeriesIdThumbnailQueryKey(
  params: Parameters<typeof client.api.v1.series>[0],
) {
  return ['api', '/api/v1/series/{seriesId}/thumbnail', params] as const
}

export function getApiV1SeriesSeriesIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesSeriesIdThumbnailQueryKey>
  >({
    queryKey: getApiV1SeriesSeriesIdThumbnailQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesSeriesIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SeriesSeriesIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesSeriesIdThumbnail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['thumbnail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SeriesSeriesIdThumbnailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1SeriesSeriesIdThumbnailsQueryKey(
  params: Parameters<typeof client.api.v1.series>[0],
) {
  return ['api', '/api/v1/series/{seriesId}/thumbnails', params] as const
}

export function getApiV1SeriesSeriesIdThumbnailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesSeriesIdThumbnailsQueryKey>
  >({
    queryKey: getApiV1SeriesSeriesIdThumbnailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .thumbnails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesSeriesIdThumbnails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdThumbnailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SeriesSeriesIdThumbnailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesSeriesIdThumbnails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdThumbnailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SeriesSeriesIdThumbnailsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1SeriesSeriesIdThumbnailsMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/thumbnails', 'POST'] as const
}

export function getPostApiV1SeriesSeriesIdThumbnailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SeriesSeriesIdThumbnailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.series(params).thumbnails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SeriesSeriesIdThumbnails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1SeriesSeriesIdThumbnailsMutationOptions<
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

export function getApiV1SeriesSeriesIdThumbnailsThumbnailIdQueryKey(
  params: Parameters<typeof client.api.v1.series>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']>[0],
) {
  return ['api', '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}', params, params2] as const
}

export function getApiV1SeriesSeriesIdThumbnailsThumbnailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SeriesSeriesIdThumbnailsThumbnailIdQueryKey>
  >({
    queryKey: getApiV1SeriesSeriesIdThumbnailsThumbnailIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .thumbnails(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SeriesSeriesIdThumbnailsThumbnailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdThumbnailsThumbnailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1SeriesSeriesIdThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SeriesSeriesIdThumbnailsThumbnailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SeriesSeriesIdThumbnailsThumbnailIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1SeriesSeriesIdThumbnailsThumbnailIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1SeriesSeriesIdThumbnailsThumbnailIdMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}', 'DELETE'] as const
}

export function getDeleteApiV1SeriesSeriesIdThumbnailsThumbnailIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SeriesSeriesIdThumbnailsThumbnailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .thumbnails(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SeriesSeriesIdThumbnailsThumbnailId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['delete']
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
  const mutationDefaults = getDeleteApiV1SeriesSeriesIdThumbnailsThumbnailIdMutationOptions<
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

export function getPutApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedMutationKey() {
  return ['api', '/api/v1/series/{seriesId}/thumbnails/{thumbnailId}/selected', 'PUT'] as const
}

export function getPutApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['selected']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['selected']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['selected']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['selected']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .series(params)
        .thumbnails(params2)
        .selected.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SeriesSeriesIdThumbnailsThumbnailIdSelected<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['selected']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.series>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.series>['thumbnails']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['selected']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['selected']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.series>['thumbnails']>['selected']['put']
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
  const mutationDefaults = getPutApiV1SeriesSeriesIdThumbnailsThumbnailIdSelectedMutationOptions<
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

export function getApiV1SettingsQueryKey() {
  return ['api', '/api/v1/settings'] as const
}

export function getApiV1SettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SettingsQueryKey>
  >({
    queryKey: getApiV1SettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Settings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Settings<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchApiV1SettingsMutationKey() {
  return ['api', '/api/v1/settings', 'PATCH'] as const
}

export function getPatchApiV1SettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.settings.patch>[0]
      options?: Parameters<typeof client.api.v1.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1SettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.settings.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.settings.patch>[0]
          options?: Parameters<typeof client.api.v1.settings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV1SettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1SharingLabelsQueryKey(
  options?: Parameters<(typeof client.api.v1)['sharing-labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sharing-labels', keyArgs] as const
}

export function getApiV1SharingLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['sharing-labels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SharingLabelsQueryKey>
  >({
    queryKey: getApiV1SharingLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['sharing-labels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SharingLabels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SharingLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['sharing-labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SharingLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1SharingLabels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['sharing-labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SharingLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['sharing-labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SharingLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1SyncpointsMeMutationKey() {
  return ['api', '/api/v1/syncpoints/me', 'DELETE'] as const
}

export function getDeleteApiV1SyncpointsMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.syncpoints.me.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.syncpoints.me.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.syncpoints.me.delete>[0]
      options?: Parameters<typeof client.api.v1.syncpoints.me.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SyncpointsMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.syncpoints.me.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SyncpointsMe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.syncpoints.me.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.syncpoints.me.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.syncpoints.me.delete>[0]
          options?: Parameters<typeof client.api.v1.syncpoints.me.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1SyncpointsMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TagsQueryKey(options?: Parameters<typeof client.api.v1.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tags', keyArgs] as const
}

export function getApiV1TagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagsQueryKey>
  >({
    queryKey: getApiV1TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Tags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Tags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1TagsBookQueryKey(
  options?: Parameters<typeof client.api.v1.tags.book.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tags/book', keyArgs] as const
}

export function getApiV1TagsBookQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.tags.book.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagsBookQueryKey>
  >({
    queryKey: getApiV1TagsBookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tags.book.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TagsBook<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TagsBookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tags.book.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1TagsBookQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1TagsBook<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.tags.book.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TagsBookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tags.book.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1TagsBookQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1TagsSeriesQueryKey(
  options?: Parameters<typeof client.api.v1.tags.series.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tags/series', keyArgs] as const
}

export function getApiV1TagsSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tags.series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.series.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.tags.series.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.series.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagsSeriesQueryKey>
  >({
    queryKey: getApiV1TagsSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tags.series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TagsSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tags.series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.tags.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TagsSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tags.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1TagsSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1TagsSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tags.series.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.series.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.tags.series.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TagsSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tags.series.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1TagsSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiV1TasksMutationKey() {
  return ['api', '/api/v1/tasks', 'DELETE'] as const
}

export function getDeleteApiV1TasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.tasks.delete>[0]
      options?: Parameters<typeof client.api.v1.tasks.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tasks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1Tasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.tasks.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.v1.tasks.delete>[0]
          options?: Parameters<typeof client.api.v1.tasks.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1TasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TransientBooksMutationKey() {
  return ['api', '/api/v1/transient-books', 'POST'] as const
}

export function getPostApiV1TransientBooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['transient-books']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['transient-books']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['transient-books']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['transient-books']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TransientBooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['transient-books'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TransientBooks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['transient-books']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v1)['transient-books']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v1)['transient-books']['post']>[0]
          options?: Parameters<(typeof client.api.v1)['transient-books']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1TransientBooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TransientBooksIdAnalyzeMutationKey() {
  return ['api', '/api/v1/transient-books/{id}/analyze', 'POST'] as const
}

export function getPostApiV1TransientBooksIdAnalyzeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['analyze']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1)['transient-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['analyze']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['transient-books']>['analyze']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1)['transient-books']>['analyze']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TransientBooksIdAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['transient-books'](params).analyze.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TransientBooksIdAnalyze<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['analyze']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v1)['transient-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['analyze']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.v1)['transient-books']>['analyze']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.api.v1)['transient-books']>['analyze']['post']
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
  const mutationDefaults = getPostApiV1TransientBooksIdAnalyzeMutationOptions<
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

export function getApiV1TransientBooksIdPagesPageNumberQueryKey(
  params: Parameters<(typeof client.api.v1)['transient-books']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>[0],
) {
  return ['api', '/api/v1/transient-books/{id}/pages/{pageNumber}', params, params2] as const
}

export function getApiV1TransientBooksIdPagesPageNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['transient-books']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TransientBooksIdPagesPageNumberQueryKey>
  >({
    queryKey: getApiV1TransientBooksIdPagesPageNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['transient-books'](params)
        .pages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1TransientBooksIdPagesPageNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['transient-books']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TransientBooksIdPagesPageNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1TransientBooksIdPagesPageNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1TransientBooksIdPagesPageNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['transient-books']>[0],
  params2: Parameters<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1TransientBooksIdPagesPageNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.v1)['transient-books']>['pages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1TransientBooksIdPagesPageNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2AgeRatingsQueryKey(
  options?: Parameters<(typeof client.api.v2)['age-ratings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/age-ratings', keyArgs] as const
}

export function getApiV2AgeRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['age-ratings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AgeRatingsQueryKey>
  >({
    queryKey: getApiV2AgeRatingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['age-ratings'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AgeRatings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgeRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['age-ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AgeRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AgeRatings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['age-ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AgeRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['age-ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AgeRatingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AuthorsQueryKey(options?: Parameters<typeof client.api.v2.authors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/authors', keyArgs] as const
}

export function getApiV2AuthorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.authors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.authors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.authors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorsQueryKey>
  >({
    queryKey: getApiV2AuthorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.authors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Authors<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.authors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.authors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.authors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AuthorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Authors<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.authors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.authors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.authors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AuthorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AuthorsNamesQueryKey(
  options?: Parameters<typeof client.api.v2.authors.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/authors/names', keyArgs] as const
}

export function getApiV2AuthorsNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.authors.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.authors.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.authors.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorsNamesQueryKey>
  >({
    queryKey: getApiV2AuthorsNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.authors.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorsNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.authors.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.authors.names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.authors.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AuthorsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorsNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.authors.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.authors.names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.authors.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AuthorsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2AuthorsRolesQueryKey(
  options?: Parameters<typeof client.api.v2.authors.roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/authors/roles', keyArgs] as const
}

export function getApiV2AuthorsRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.authors.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2AuthorsRolesQueryKey>
  >({
    queryKey: getApiV2AuthorsRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.authors.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2AuthorsRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorsRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.authors.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2AuthorsRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2AuthorsRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.authors.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2AuthorsRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.authors.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2AuthorsRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2GenresQueryKey(options?: Parameters<typeof client.api.v2.genres.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/genres', keyArgs] as const
}

export function getApiV2GenresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.genres.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.genres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.genres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2GenresQueryKey>
  >({
    queryKey: getApiV2GenresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Genres<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2GenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Genres<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2GenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2GenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2LanguagesQueryKey(
  options?: Parameters<typeof client.api.v2.languages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/languages', keyArgs] as const
}

export function getApiV2LanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2LanguagesQueryKey>
  >({
    queryKey: getApiV2LanguagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Languages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Languages<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2LanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2LanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2PublishersQueryKey(
  options?: Parameters<typeof client.api.v2.publishers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/publishers', keyArgs] as const
}

export function getApiV2PublishersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.publishers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.publishers.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.publishers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.publishers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2PublishersQueryKey>
  >({
    queryKey: getApiV2PublishersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.publishers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Publishers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.publishers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.publishers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.publishers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PublishersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.publishers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2PublishersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Publishers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.publishers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.publishers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.publishers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2PublishersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.publishers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2PublishersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2SeriesReleaseYearsQueryKey(
  options?: Parameters<(typeof client.api.v2.series)['release-years']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/series/release-years', keyArgs] as const
}

export function getApiV2SeriesReleaseYearsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2.series)['release-years']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2SeriesReleaseYearsQueryKey>
  >({
    queryKey: getApiV2SeriesReleaseYearsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.series['release-years'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2SeriesReleaseYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SeriesReleaseYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2.series)['release-years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2SeriesReleaseYearsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2SeriesReleaseYears<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.series)['release-years']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SeriesReleaseYearsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2.series)['release-years']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2SeriesReleaseYearsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2SeriesSeriesIdReadProgressTachiyomiQueryKey(
  params: Parameters<typeof client.api.v2.series>[0],
) {
  return ['api', '/api/v2/series/{seriesId}/read-progress/tachiyomi', params] as const
}

export function getApiV2SeriesSeriesIdReadProgressTachiyomiQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.series>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2SeriesSeriesIdReadProgressTachiyomiQueryKey>
  >({
    queryKey: getApiV2SeriesSeriesIdReadProgressTachiyomiQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .series(params)
        ['read-progress'].tachiyomi.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2SeriesSeriesIdReadProgressTachiyomi<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.series>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SeriesSeriesIdReadProgressTachiyomiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2SeriesSeriesIdReadProgressTachiyomiQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2SeriesSeriesIdReadProgressTachiyomi<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.series>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SeriesSeriesIdReadProgressTachiyomiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2SeriesSeriesIdReadProgressTachiyomiQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV2SeriesSeriesIdReadProgressTachiyomiMutationKey() {
  return ['api', '/api/v2/series/{seriesId}/read-progress/tachiyomi', 'PUT'] as const
}

export function getPutApiV2SeriesSeriesIdReadProgressTachiyomiMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.series>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV2SeriesSeriesIdReadProgressTachiyomiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2
        .series(params)
        ['read-progress'].tachiyomi.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV2SeriesSeriesIdReadProgressTachiyomi<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.series>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v2.series>['read-progress']['tachiyomi']['put']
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
  const mutationDefaults = getPutApiV2SeriesSeriesIdReadProgressTachiyomiMutationOptions<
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

export function getApiV2SharingLabelsQueryKey(
  options?: Parameters<(typeof client.api.v2)['sharing-labels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/sharing-labels', keyArgs] as const
}

export function getApiV2SharingLabelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2)['sharing-labels']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2SharingLabelsQueryKey>
  >({
    queryKey: getApiV2SharingLabelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2['sharing-labels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2SharingLabels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SharingLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['sharing-labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2SharingLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2SharingLabels<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2)['sharing-labels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2SharingLabelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['sharing-labels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2SharingLabelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2TagsQueryKey(options?: Parameters<typeof client.api.v2.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/tags', keyArgs] as const
}

export function getApiV2TagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2TagsQueryKey>
  >({
    queryKey: getApiV2TagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Tags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Tags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2UsersQueryKey() {
  return ['api', '/api/v2/users'] as const
}

export function getApiV2UsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersQueryKey>
  >({
    queryKey: getApiV2UsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2UsersMutationKey() {
  return ['api', '/api/v2/users', 'POST'] as const
}

export function getPostApiV2UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.users.post>[0]
      options?: Parameters<typeof client.api.v2.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.users.post>[0]
          options?: Parameters<typeof client.api.v2.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersAuthenticationActivityQueryKey(
  options?: Parameters<(typeof client.api.v2.users)['authentication-activity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/users/authentication-activity', keyArgs] as const
}

export function getApiV2UsersAuthenticationActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2.users)['authentication-activity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersAuthenticationActivityQueryKey>
  >({
    queryKey: getApiV2UsersAuthenticationActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.users['authentication-activity'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersAuthenticationActivity<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersAuthenticationActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2.users)['authentication-activity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UsersAuthenticationActivityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UsersAuthenticationActivity<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.users)['authentication-activity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersAuthenticationActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2.users)['authentication-activity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UsersAuthenticationActivityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV2UsersMeQueryKey(
  options?: Parameters<typeof client.api.v2.users.me.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/users/me', keyArgs] as const
}

export function getApiV2UsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v2.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v2.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersMeQueryKey>
  >({
    queryKey: getApiV2UsersMeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v2.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV2UsersMeApiKeysQueryKey() {
  return ['api', '/api/v2/users/me/api-keys'] as const
}

export function getApiV2UsersMeApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2.users.me)['api-keys']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersMeApiKeysQueryKey>
  >({
    queryKey: getApiV2UsersMeApiKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.users.me['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersMeApiKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersMeApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2.users.me)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV2UsersMeApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV2UsersMeApiKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersMeApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2.users.me)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV2UsersMeApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV2UsersMeApiKeysMutationKey() {
  return ['api', '/api/v2/users/me/api-keys', 'POST'] as const
}

export function getPostApiV2UsersMeApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v2.users.me)['api-keys']['post']>[0]
      options?: Parameters<(typeof client.api.v2.users.me)['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV2UsersMeApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.users.me['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV2UsersMeApiKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.users.me)['api-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.v2.users.me)['api-keys']['post']>[0]
          options?: Parameters<(typeof client.api.v2.users.me)['api-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV2UsersMeApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2UsersMeApiKeysKeyIdMutationKey() {
  return ['api', '/api/v2/users/me/api-keys/{keyId}', 'DELETE'] as const
}

export function getDeleteApiV2UsersMeApiKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2.users.me)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v2.users.me)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v2.users.me)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v2.users.me)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.v2.users.me)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UsersMeApiKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.users.me['api-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UsersMeApiKeysKeyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2.users.me)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.v2.users.me)['api-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v2.users.me)['api-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.api.v2.users.me)['api-keys']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.api.v2.users.me)['api-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2UsersMeApiKeysKeyIdMutationOptions<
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

export function getApiV2UsersMeAuthenticationActivityQueryKey(
  options?: Parameters<(typeof client.api.v2.users.me)['authentication-activity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/users/me/authentication-activity', keyArgs] as const
}

export function getApiV2UsersMeAuthenticationActivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v2.users.me)['authentication-activity']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersMeAuthenticationActivityQueryKey>
  >({
    queryKey: getApiV2UsersMeAuthenticationActivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2.users.me['authentication-activity'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersMeAuthenticationActivity<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersMeAuthenticationActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2.users.me)['authentication-activity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UsersMeAuthenticationActivityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UsersMeAuthenticationActivity<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v2.users.me)['authentication-activity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersMeAuthenticationActivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2.users.me)['authentication-activity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UsersMeAuthenticationActivityQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV2UsersMePasswordMutationKey() {
  return ['api', '/api/v2/users/me/password', 'PATCH'] as const
}

export function getPatchApiV2UsersMePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.users.me.password.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v2.users.me.password.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v2.users.me.password.patch>[0]
      options?: Parameters<typeof client.api.v2.users.me.password.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2UsersMePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.users.me.password.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2UsersMePassword<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v2.users.me.password.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v2.users.me.password.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v2.users.me.password.patch>[0]
          options?: Parameters<typeof client.api.v2.users.me.password.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2UsersMePasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV2UsersIdMutationKey() {
  return ['api', '/api/v2/users/{id}', 'DELETE'] as const
}

export function getDeleteApiV2UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v2.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV2UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v2.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV2UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV2UsersIdMutationKey() {
  return ['api', '/api/v2/users/{id}', 'PATCH'] as const
}

export function getPatchApiV2UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV2UsersIdAuthenticationActivityLatestQueryKey(
  params: Parameters<typeof client.api.v2.users>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/users/{id}/authentication-activity/latest', params, keyArgs] as const
}

export function getApiV2UsersIdAuthenticationActivityLatestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.users>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV2UsersIdAuthenticationActivityLatestQueryKey>
  >({
    queryKey: getApiV2UsersIdAuthenticationActivityLatestQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v2
        .users(params)
        ['authentication-activity'].latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV2UsersIdAuthenticationActivityLatest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersIdAuthenticationActivityLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV2UsersIdAuthenticationActivityLatestQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV2UsersIdAuthenticationActivityLatest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v2.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV2UsersIdAuthenticationActivityLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v2.users>['authentication-activity']['latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV2UsersIdAuthenticationActivityLatestQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchApiV2UsersIdPasswordMutationKey() {
  return ['api', '/api/v2/users/{id}/password', 'PATCH'] as const
}

export function getPatchApiV2UsersIdPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['password']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['password']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v2.users>['password']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v2.users>['password']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV2UsersIdPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v2.users(params).password.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV2UsersIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['password']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v2.users>['password']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v2.users>['password']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.api.v2.users>['password']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiV2UsersIdPasswordMutationOptions<TError, TOnMutateResult>(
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

export function getApiV3NotableEntitiesQueryKey(
  options?: Parameters<(typeof client.api.v3)['notable-entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/notable-entities', keyArgs] as const
}

export function getApiV3NotableEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v3)['notable-entities']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3NotableEntitiesQueryKey>
  >({
    queryKey: getApiV3NotableEntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3['notable-entities'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3NotableEntities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotableEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3)['notable-entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3NotableEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3NotableEntities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotableEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3)['notable-entities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3NotableEntitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3NotableEntitiesKindsQueryKey(
  options?: Parameters<(typeof client.api.v3)['notable-entities']['kinds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/notable-entities/kinds', keyArgs] as const
}

export function getApiV3NotableEntitiesKindsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v3)['notable-entities']['kinds']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3NotableEntitiesKindsQueryKey>
  >({
    queryKey: getApiV3NotableEntitiesKindsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3['notable-entities'].kinds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3NotableEntitiesKinds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotableEntitiesKindsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3)['notable-entities']['kinds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3NotableEntitiesKindsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3NotableEntitiesKinds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['kinds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotableEntitiesKindsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3)['notable-entities']['kinds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3NotableEntitiesKindsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV3NotableEntitiesNamesQueryKey(
  options?: Parameters<(typeof client.api.v3)['notable-entities']['names']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/notable-entities/names', keyArgs] as const
}

export function getApiV3NotableEntitiesNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v3)['notable-entities']['names']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV3NotableEntitiesNamesQueryKey>
  >({
    queryKey: getApiV3NotableEntitiesNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v3['notable-entities'].names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV3NotableEntitiesNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotableEntitiesNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3)['notable-entities']['names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV3NotableEntitiesNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV3NotableEntitiesNames<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.v3)['notable-entities']['names']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV3NotableEntitiesNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v3)['notable-entities']['names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV3NotableEntitiesNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
