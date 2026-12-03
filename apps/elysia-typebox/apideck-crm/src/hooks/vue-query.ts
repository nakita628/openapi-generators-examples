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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmActivitiesQueryKey(options: Parameters<typeof client.crm.activities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/activities', keyArgs] as const
}

export function getCrmActivitiesQueryOptions(
  options: Parameters<typeof client.crm.activities.get>[0],
) {
  return {
    queryKey: getCrmActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmActivities<
  TData = Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.activities.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.activities.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.activities.post>[0]
            options: Parameters<typeof client.crm.activities.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.activities>[0]>,
  options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/activities/{id}', toValue(params), keyArgs] as const
}

export function getCrmActivitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.activities>[0]>,
  options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmActivitiesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .activities(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.activities>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmActivitiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmActivitiesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .activities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.activities>[0]>) {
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
      const { data, error } = await client.crm.activities(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.activities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.activities>[0]>) {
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
      const { data, error } = await client.crm.activities(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.activities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCrmCompaniesQueryOptions(
  options: Parameters<typeof client.crm.companies.get>[0],
) {
  return {
    queryKey: getCrmCompaniesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.companies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmCompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmCompaniesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.companies.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.companies.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.companies.post>[0]
            options: Parameters<typeof client.crm.companies.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.companies>[0]>,
  options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/companies/{id}', toValue(params), keyArgs] as const
}

export function getCrmCompaniesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.companies>[0]>,
  options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmCompaniesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .companies(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmCompaniesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmCompaniesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .companies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.companies>[0]>) {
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
      const { data, error } = await client.crm.companies(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.companies>[0]>) {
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
      const { data, error } = await client.crm.companies(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCrmContactsQueryOptions(options: Parameters<typeof client.crm.contacts.get>[0]) {
  return {
    queryKey: getCrmContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.contacts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmContacts<
  TData = Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.contacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.contacts.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.contacts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.contacts.post>[0]
            options: Parameters<typeof client.crm.contacts.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.contacts>[0]>,
  options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/contacts/{id}', toValue(params), keyArgs] as const
}

export function getCrmContactsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.contacts>[0]>,
  options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmContactsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .contacts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.contacts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmContactsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmContactsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .contacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.contacts>[0]>) {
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
      const { data, error } = await client.crm.contacts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.contacts>[0]>) {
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
      const { data, error } = await client.crm.contacts(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.contacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCrmLeadsQueryOptions(options: Parameters<typeof client.crm.leads.get>[0]) {
  return {
    queryKey: getCrmLeadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.leads.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmLeads<
  TData = Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmLeadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.leads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmLeadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.leads.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.leads.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.leads.post>[0]
            options: Parameters<typeof client.crm.leads.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.leads>[0]>,
  options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/leads/{id}', toValue(params), keyArgs] as const
}

export function getCrmLeadsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.leads>[0]>,
  options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmLeadsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .leads(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmLeadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.leads>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmLeadsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmLeadsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .leads(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.leads>[0]>) {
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
      const { data, error } = await client.crm.leads(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.leads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.leads>[0]>) {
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
      const { data, error } = await client.crm.leads(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.leads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCrmNotesQueryOptions(options: Parameters<typeof client.crm.notes.get>[0]) {
  return {
    queryKey: getCrmNotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.notes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmNotes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmNotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.notes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmNotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.notes.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.notes.post>[0]
            options: Parameters<typeof client.crm.notes.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/notes/{id}', toValue(params), keyArgs] as const
}

export function getCrmNotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmNotesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .notes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmNotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmNotesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .notes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>) {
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
      const { data, error } = await client.crm.notes(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>) {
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
      const { data, error } = await client.crm.notes(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.notes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCrmOpportunitiesQueryOptions(
  options: Parameters<typeof client.crm.opportunities.get>[0],
) {
  return {
    queryKey: getCrmOpportunitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.opportunities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.crm.opportunities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.crm.opportunities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmOpportunitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.opportunities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmOpportunitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.opportunities.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.crm.opportunities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.crm.opportunities.post>[0]
            options: Parameters<typeof client.crm.opportunities.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.opportunities>[0]>,
  options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/opportunities/{id}', toValue(params), keyArgs] as const
}

export function getCrmOpportunitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.opportunities>[0]>,
  options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmOpportunitiesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .opportunities(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.opportunities>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmOpportunitiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmOpportunitiesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .opportunities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.opportunities>[0]>) {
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
      const { data, error } = await client.crm.opportunities(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.opportunities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.opportunities>[0]>) {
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
      const { data, error } = await client.crm.opportunities(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.opportunities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCrmPipelinesQueryOptions(
  options: Parameters<typeof client.crm.pipelines.get>[0],
) {
  return {
    queryKey: getCrmPipelinesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.pipelines.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmPipelines<
  TData = Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmPipelinesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.pipelines.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmPipelinesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.pipelines.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.pipelines.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.pipelines.post>[0]
            options: Parameters<typeof client.crm.pipelines.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.pipelines>[0]>,
  options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/pipelines/{id}', toValue(params), keyArgs] as const
}

export function getCrmPipelinesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.pipelines>[0]>,
  options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmPipelinesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .pipelines(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.pipelines>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmPipelinesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmPipelinesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .pipelines(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.pipelines>[0]>) {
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
      const { data, error } = await client.crm.pipelines(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.pipelines>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.pipelines>[0]>) {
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
      const { data, error } = await client.crm.pipelines(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.pipelines>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCrmUsersQueryOptions(options: Parameters<typeof client.crm.users.get>[0]) {
  return {
    queryKey: getCrmUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmUsers<
  TData = Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
          ReturnType<typeof getCrmUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.users.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.crm.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.crm.users.post>[0]
            options: Parameters<typeof client.crm.users.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.users>[0]>,
  options: Parameters<ReturnType<typeof client.crm.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/users/{id}', toValue(params), keyArgs] as const
}

export function getCrmUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.users>[0]>,
  options: Parameters<ReturnType<typeof client.crm.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmUsersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm
        .users(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCrmUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.crm.users>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.crm.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmUsersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.users>[0]>) {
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
      const { data, error } = await client.crm.users(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.crm.users>[0]>) {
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
      const { data, error } = await client.crm.users(toValue(params)).patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.crm.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
