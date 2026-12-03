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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmActivitiesQueryKey(options: Parameters<typeof client.crm.activities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/activities', keyArgs] as const
}

export function getCrmActivitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.get>>['error'], null>,
>(options: Parameters<typeof client.crm.activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmActivitiesQueryKey>
  >({
    queryKey: getCrmActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmActivities<
  TData = Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmActivities<
  TData = Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmActivitiesMutationKey() {
  return ['crm', '/crm/activities', 'POST'] as const
}

export function getPostCrmActivitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.activities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.activities.post>[0]
      options: Parameters<typeof client.crm.activities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.activities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.activities.post>[0]
          options: Parameters<typeof client.crm.activities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmActivitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmActivitiesIdQueryKey(
  params: Parameters<typeof client.crm.activities>[0],
  options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/activities/{id}', params, keyArgs] as const
}

export function getCrmActivitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmActivitiesIdQueryKey>
  >({
    queryKey: getCrmActivitiesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .activities(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmActivitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmActivitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmActivitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmActivitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmActivitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmActivitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmActivitiesIdMutationKey() {
  return ['crm', '/crm/activities/{id}', 'DELETE'] as const
}

export function getDeleteCrmActivitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.activities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.activities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.activities>['delete']>[0]
      options: Parameters<ReturnType<typeof client.crm.activities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmActivitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.activities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.activities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.crm.activities>['delete']>[0]
          options: Parameters<ReturnType<typeof client.crm.activities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmActivitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmActivitiesIdMutationKey() {
  return ['crm', '/crm/activities/{id}', 'PATCH'] as const
}

export function getPatchCrmActivitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.activities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.activities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.activities>['patch']>[0]
      options: Parameters<ReturnType<typeof client.crm.activities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmActivitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.activities(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.activities>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.crm.activities>['patch']>[0]
          options: Parameters<ReturnType<typeof client.crm.activities>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmActivitiesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmCompaniesQueryKey(options: Parameters<typeof client.crm.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/companies', keyArgs] as const
}

export function getCrmCompaniesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.get>>['error'], null>,
>(options: Parameters<typeof client.crm.companies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmCompaniesQueryKey>
  >({
    queryKey: getCrmCompaniesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.companies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmCompaniesMutationKey() {
  return ['crm', '/crm/companies', 'POST'] as const
}

export function getPostCrmCompaniesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.companies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.companies.post>[0]
      options: Parameters<typeof client.crm.companies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmCompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.companies.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.companies.post>[0]
          options: Parameters<typeof client.crm.companies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmCompaniesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmCompaniesIdQueryKey(
  params: Parameters<typeof client.crm.companies>[0],
  options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/companies/{id}', params, keyArgs] as const
}

export function getCrmCompaniesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmCompaniesIdQueryKey>
  >({
    queryKey: getCrmCompaniesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .companies(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmCompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmCompaniesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmCompaniesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmCompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmCompaniesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmCompaniesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmCompaniesIdMutationKey() {
  return ['crm', '/crm/companies/{id}', 'DELETE'] as const
}

export function getDeleteCrmCompaniesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.companies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.companies>['delete']>[0]
      options: Parameters<ReturnType<typeof client.crm.companies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmCompaniesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.companies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.companies>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.crm.companies>['delete']>[0]
          options: Parameters<ReturnType<typeof client.crm.companies>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmCompaniesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmCompaniesIdMutationKey() {
  return ['crm', '/crm/companies/{id}', 'PATCH'] as const
}

export function getPatchCrmCompaniesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.companies>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.companies>['patch']>[0]
      options: Parameters<ReturnType<typeof client.crm.companies>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmCompaniesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.companies(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.companies>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.crm.companies>['patch']>[0]
          options: Parameters<ReturnType<typeof client.crm.companies>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmCompaniesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmContactsQueryKey(options: Parameters<typeof client.crm.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/contacts', keyArgs] as const
}

export function getCrmContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.get>>['error'], null>,
>(options: Parameters<typeof client.crm.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmContactsQueryKey>
  >({
    queryKey: getCrmContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.contacts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmContacts<
  TData = Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmContacts<
  TData = Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmContactsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmContactsMutationKey() {
  return ['crm', '/crm/contacts', 'POST'] as const
}

export function getPostCrmContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.contacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.contacts.post>[0]
      options: Parameters<typeof client.crm.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.contacts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.contacts.post>[0]
          options: Parameters<typeof client.crm.contacts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmContactsIdQueryKey(
  params: Parameters<typeof client.crm.contacts>[0],
  options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/contacts/{id}', params, keyArgs] as const
}

export function getCrmContactsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmContactsIdQueryKey>
  >({
    queryKey: getCrmContactsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .contacts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmContactsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmContactsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmContactsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmContactsIdMutationKey() {
  return ['crm', '/crm/contacts/{id}', 'DELETE'] as const
}

export function getDeleteCrmContactsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[0]
      options: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.contacts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[0]
          options: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmContactsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmContactsIdMutationKey() {
  return ['crm', '/crm/contacts/{id}', 'PATCH'] as const
}

export function getPatchCrmContactsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[0]
      options: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmContactsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.contacts(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[0]
          options: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmContactsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmLeadsQueryKey(options: Parameters<typeof client.crm.leads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/leads', keyArgs] as const
}

export function getCrmLeadsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.get>>['error'], null>,
>(options: Parameters<typeof client.crm.leads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLeadsQueryKey>
  >({
    queryKey: getCrmLeadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.leads.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLeads<
  TData = Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLeadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.leads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmLeadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmLeads<
  TData = Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLeadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.leads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmLeadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmLeadsMutationKey() {
  return ['crm', '/crm/leads', 'POST'] as const
}

export function getPostCrmLeadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.leads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.leads.post>[0]
      options: Parameters<typeof client.crm.leads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmLeadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.leads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.leads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.leads.post>[0]
          options: Parameters<typeof client.crm.leads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmLeadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmLeadsIdQueryKey(
  params: Parameters<typeof client.crm.leads>[0],
  options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/leads/{id}', params, keyArgs] as const
}

export function getCrmLeadsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLeadsIdQueryKey>
  >({
    queryKey: getCrmLeadsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .leads(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLeadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLeadsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmLeadsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmLeadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLeadsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmLeadsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmLeadsIdMutationKey() {
  return ['crm', '/crm/leads/{id}', 'DELETE'] as const
}

export function getDeleteCrmLeadsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.leads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.leads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.leads>['delete']>[0]
      options: Parameters<ReturnType<typeof client.crm.leads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmLeadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.leads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.leads>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.crm.leads>['delete']>[0]
          options: Parameters<ReturnType<typeof client.crm.leads>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmLeadsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmLeadsIdMutationKey() {
  return ['crm', '/crm/leads/{id}', 'PATCH'] as const
}

export function getPatchCrmLeadsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.leads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.leads>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.leads>['patch']>[0]
      options: Parameters<ReturnType<typeof client.crm.leads>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmLeadsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.leads(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.leads>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.crm.leads>['patch']>[0]
          options: Parameters<ReturnType<typeof client.crm.leads>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmLeadsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmNotesQueryKey(options: Parameters<typeof client.crm.notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/notes', keyArgs] as const
}

export function getCrmNotesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(options: Parameters<typeof client.crm.notes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmNotesQueryKey>
  >({
    queryKey: getCrmNotesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.notes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmNotes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmNotes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmNotesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmNotesMutationKey() {
  return ['crm', '/crm/notes', 'POST'] as const
}

export function getPostCrmNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.notes.post>[0]
      options: Parameters<typeof client.crm.notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.notes.post>[0]
          options: Parameters<typeof client.crm.notes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmNotesIdQueryKey(
  params: Parameters<typeof client.crm.notes>[0],
  options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/notes/{id}', params, keyArgs] as const
}

export function getCrmNotesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmNotesIdQueryKey>
  >({
    queryKey: getCrmNotesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .notes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmNotesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmNotesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmNotesIdMutationKey() {
  return ['crm', '/crm/notes/{id}', 'DELETE'] as const
}

export function getDeleteCrmNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
      options: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.notes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
          options: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmNotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmNotesIdMutationKey() {
  return ['crm', '/crm/notes/{id}', 'PATCH'] as const
}

export function getPatchCrmNotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.notes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
      options: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmNotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.notes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
          options: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmNotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmOpportunitiesQueryKey(
  options: Parameters<typeof client.crm.opportunities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/opportunities', keyArgs] as const
}

export function getCrmOpportunitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.opportunities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.get>>['error'], null>,
>(options: Parameters<typeof client.crm.opportunities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.opportunities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmOpportunitiesQueryKey>
  >({
    queryKey: getCrmOpportunitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.opportunities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmOpportunities<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.opportunities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.opportunities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmOpportunitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.opportunities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmOpportunitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmOpportunities<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.opportunities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.opportunities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmOpportunitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.opportunities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmOpportunitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmOpportunitiesMutationKey() {
  return ['crm', '/crm/opportunities', 'POST'] as const
}

export function getPostCrmOpportunitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.opportunities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.opportunities.post>[0]
      options: Parameters<typeof client.crm.opportunities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmOpportunitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.opportunities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmOpportunities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.opportunities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.opportunities.post>[0]
          options: Parameters<typeof client.crm.opportunities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmOpportunitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmOpportunitiesIdQueryKey(
  params: Parameters<typeof client.crm.opportunities>[0],
  options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/opportunities/{id}', params, keyArgs] as const
}

export function getCrmOpportunitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmOpportunitiesIdQueryKey>
  >({
    queryKey: getCrmOpportunitiesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .opportunities(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmOpportunitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmOpportunitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmOpportunitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmOpportunitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmOpportunitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmOpportunitiesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmOpportunitiesIdMutationKey() {
  return ['crm', '/crm/opportunities/{id}', 'DELETE'] as const
}

export function getDeleteCrmOpportunitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.opportunities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[0]
      options: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmOpportunitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.opportunities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmOpportunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[0]
          options: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmOpportunitiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchCrmOpportunitiesIdMutationKey() {
  return ['crm', '/crm/opportunities/{id}', 'PATCH'] as const
}

export function getPatchCrmOpportunitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.opportunities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[0]
      options: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmOpportunitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.opportunities(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmOpportunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[0]
          options: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmOpportunitiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getCrmPipelinesQueryKey(options: Parameters<typeof client.crm.pipelines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/pipelines', keyArgs] as const
}

export function getCrmPipelinesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.get>>['error'], null>,
>(options: Parameters<typeof client.crm.pipelines.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelinesQueryKey>
  >({
    queryKey: getCrmPipelinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipelines.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPipelines<
  TData = Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.pipelines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmPipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmPipelines<
  TData = Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.pipelines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmPipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmPipelinesMutationKey() {
  return ['crm', '/crm/pipelines', 'POST'] as const
}

export function getPostCrmPipelinesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.pipelines.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.pipelines.post>[0]
      options: Parameters<typeof client.crm.pipelines.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmPipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmPipelines<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.pipelines.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.pipelines.post>[0]
          options: Parameters<typeof client.crm.pipelines.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmPipelinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmPipelinesIdQueryKey(
  params: Parameters<typeof client.crm.pipelines>[0],
  options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/pipelines/{id}', params, keyArgs] as const
}

export function getCrmPipelinesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelinesIdQueryKey>
  >({
    queryKey: getCrmPipelinesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .pipelines(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPipelinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmPipelinesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmPipelinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmPipelinesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmPipelinesIdMutationKey() {
  return ['crm', '/crm/pipelines/{id}', 'DELETE'] as const
}

export function getDeleteCrmPipelinesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.pipelines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[0]
      options: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmPipelinesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmPipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[0]
          options: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmPipelinesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmPipelinesIdMutationKey() {
  return ['crm', '/crm/pipelines/{id}', 'PATCH'] as const
}

export function getPatchCrmPipelinesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.pipelines>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[0]
      options: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmPipelinesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmPipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[0]
          options: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmPipelinesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmUsersQueryKey(options: Parameters<typeof client.crm.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/users', keyArgs] as const
}

export function getCrmUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.get>>['error'], null>,
>(options: Parameters<typeof client.crm.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCrmUsersQueryKey>
  >({
    queryKey: getCrmUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmUsers<
  TData = Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmUsers<
  TData = Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmUsersMutationKey() {
  return ['crm', '/crm/users', 'POST'] as const
}

export function getPostCrmUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.crm.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.crm.users.post>[0]
      options: Parameters<typeof client.crm.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.crm.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.crm.users.post>[0]
          options: Parameters<typeof client.crm.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmUsersIdQueryKey(
  params: Parameters<typeof client.crm.users>[0],
  options: Parameters<ReturnType<typeof client.crm.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/users/{id}', params, keyArgs] as const
}

export function getCrmUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.users>[0],
  options: Parameters<ReturnType<typeof client.crm.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmUsersIdQueryKey>
  >({
    queryKey: getCrmUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm
        .users(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.users>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCrmUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.users>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCrmUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCrmUsersIdMutationKey() {
  return ['crm', '/crm/users/{id}', 'DELETE'] as const
}

export function getDeleteCrmUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.crm.users>['delete']>[0]
      options: Parameters<ReturnType<typeof client.crm.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.crm.users>['delete']>[0]
          options: Parameters<ReturnType<typeof client.crm.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCrmUsersIdMutationKey() {
  return ['crm', '/crm/users/{id}', 'PATCH'] as const
}

export function getPatchCrmUsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.crm.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.crm.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.crm.users>['patch']>[0]
      options: Parameters<ReturnType<typeof client.crm.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmUsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.crm.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.crm.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.crm.users>['patch']>[0]
          options: Parameters<ReturnType<typeof client.crm.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCrmUsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
