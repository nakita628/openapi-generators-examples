import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectCrmActivities<
  TData = Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.activities.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCrmActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmActivitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmActivitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.crm.activities>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmActivitiesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteCrmActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.activities>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmActivitiesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCrmActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.activities>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmActivitiesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.companies.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmCompaniesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCrmCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmCompaniesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmCompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.crm.companies>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmCompaniesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteCrmCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.companies>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmCompaniesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCrmCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.companies>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmCompaniesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmContacts<
  TData = Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.contacts.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmContactsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCrmContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmContactsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmContactsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.crm.contacts>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmContactsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteCrmContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.contacts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmContactsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCrmContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.contacts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmContactsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmLeads<
  TData = Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLeadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.leads.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmLeadsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCrmLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmLeadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmLeadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.crm.leads>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmLeadsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteCrmLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.leads>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmLeadsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCrmLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.leads>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmLeadsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmNotes<
  TData = Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmNotesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.notes.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmNotesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmNotesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmNotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.crm.notes>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmNotesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.notes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmNotesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.notes>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmNotesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmOpportunities<
  TData = Extract<
    Awaited<ReturnType<typeof client.crm.opportunities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.opportunities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmOpportunitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.opportunities.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmOpportunitiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCrmOpportunities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmOpportunitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmOpportunitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.crm.opportunities>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCrmOpportunitiesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDeleteCrmOpportunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.opportunities>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmOpportunitiesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCrmOpportunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.opportunities>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmOpportunitiesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmPipelines<
  TData = Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.pipelines.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmPipelinesQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCrmPipelines<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmPipelinesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmPipelinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.crm.pipelines>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmPipelinesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteCrmPipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.pipelines>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmPipelinesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCrmPipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.pipelines>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmPipelinesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmUsers<
  TData = Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCrmUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.crm.users.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmUsersQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostCrmUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrmUsersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectCrmUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.crm.users>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCrmUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteCrmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCrmUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPatchCrmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.crm.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCrmUsersIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
