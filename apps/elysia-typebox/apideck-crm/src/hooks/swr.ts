import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmActivitiesKey(options: Parameters<typeof client.crm.activities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/activities', keyArgs] as const
}

export function useGetCrmActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmActivitiesKey() {
  return ['crm', '/crm/activities', 'POST'] as const
}

export function usePostCrmActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.activities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.activities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.activities.post>[0]
      options: Parameters<typeof client.crm.activities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.activities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.activities.post>[0]
        options: Parameters<typeof client.crm.activities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.activities.post>[0]
            options: Parameters<typeof client.crm.activities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.activities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmActivitiesIdKey(
  params: Parameters<typeof client.crm.activities>[0],
  options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/activities/{id}', params, keyArgs] as const
}

export function useGetCrmActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmActivitiesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.activities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.activities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmActivitiesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.activities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.activities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmActivitiesIdKey() {
  return ['crm', '/crm/activities/{id}', 'DELETE'] as const
}

export function useDeleteCrmActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.activities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.activities>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.activities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmActivitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.activities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.activities>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.activities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.activities>['delete']>[0]
            options: Parameters<ReturnType<typeof client.crm.activities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.activities(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmActivitiesIdKey() {
  return ['crm', '/crm/activities/{id}', 'PATCH'] as const
}

export function usePatchCrmActivitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.activities>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.activities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.activities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.activities>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.activities>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmActivitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.activities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.activities>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.activities>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.activities>['patch']>[0]
            options: Parameters<ReturnType<typeof client.crm.activities>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.activities(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmCompaniesKey(options: Parameters<typeof client.crm.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/companies', keyArgs] as const
}

export function useGetCrmCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmCompaniesKey() {
  return ['crm', '/crm/companies', 'POST'] as const
}

export function usePostCrmCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.companies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.companies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.companies.post>[0]
      options: Parameters<typeof client.crm.companies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmCompaniesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.companies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.companies.post>[0]
        options: Parameters<typeof client.crm.companies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.companies.post>[0]
            options: Parameters<typeof client.crm.companies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.companies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmCompaniesIdKey(
  params: Parameters<typeof client.crm.companies>[0],
  options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/companies/{id}', params, keyArgs] as const
}

export function useGetCrmCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmCompaniesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmCompaniesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmCompaniesIdKey() {
  return ['crm', '/crm/companies/{id}', 'DELETE'] as const
}

export function useDeleteCrmCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.companies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.companies>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.companies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmCompaniesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.companies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.companies>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.companies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.companies>['delete']>[0]
            options: Parameters<ReturnType<typeof client.crm.companies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.companies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmCompaniesIdKey() {
  return ['crm', '/crm/companies/{id}', 'PATCH'] as const
}

export function usePatchCrmCompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.companies>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.companies>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.companies>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.companies>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmCompaniesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.companies>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.companies>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.companies>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.companies>['patch']>[0]
            options: Parameters<ReturnType<typeof client.crm.companies>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.companies(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmContactsKey(options: Parameters<typeof client.crm.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/contacts', keyArgs] as const
}

export function useGetCrmContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.contacts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmContactsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.contacts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmContactsKey() {
  return ['crm', '/crm/contacts', 'POST'] as const
}

export function usePostCrmContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.contacts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.contacts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.contacts.post>[0]
      options: Parameters<typeof client.crm.contacts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.contacts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.contacts.post>[0]
        options: Parameters<typeof client.crm.contacts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.contacts.post>[0]
            options: Parameters<typeof client.crm.contacts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmContactsIdKey(
  params: Parameters<typeof client.crm.contacts>[0],
  options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/contacts/{id}', params, keyArgs] as const
}

export function useGetCrmContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmContactsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.contacts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmContactsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.contacts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmContactsIdKey() {
  return ['crm', '/crm/contacts/{id}', 'DELETE'] as const
}

export function useDeleteCrmContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmContactsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[0]
            options: Parameters<ReturnType<typeof client.crm.contacts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.contacts(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmContactsIdKey() {
  return ['crm', '/crm/contacts/{id}', 'PATCH'] as const
}

export function usePatchCrmContactsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.contacts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmContactsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.contacts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[0]
            options: Parameters<ReturnType<typeof client.crm.contacts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.contacts(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmLeadsKey(options: Parameters<typeof client.crm.leads.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/leads', keyArgs] as const
}

export function useGetCrmLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.leads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLeadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.leads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.leads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLeadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.leads.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.leads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmLeadsKey() {
  return ['crm', '/crm/leads', 'POST'] as const
}

export function usePostCrmLeads<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.leads.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.leads.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.leads.post>[0]
      options: Parameters<typeof client.crm.leads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmLeadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.leads.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.leads.post>[0]
        options: Parameters<typeof client.crm.leads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.leads.post>[0]
            options: Parameters<typeof client.crm.leads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.leads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmLeadsIdKey(
  params: Parameters<typeof client.crm.leads>[0],
  options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/leads/{id}', params, keyArgs] as const
}

export function useGetCrmLeadsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLeadsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.leads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmLeadsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.leads>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmLeadsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.leads>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.leads(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmLeadsIdKey() {
  return ['crm', '/crm/leads/{id}', 'DELETE'] as const
}

export function useDeleteCrmLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.leads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.leads>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.leads>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmLeadsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.leads>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.leads>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.leads>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.leads>['delete']>[0]
            options: Parameters<ReturnType<typeof client.crm.leads>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.leads(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmLeadsIdKey() {
  return ['crm', '/crm/leads/{id}', 'PATCH'] as const
}

export function usePatchCrmLeadsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.leads>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.leads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.leads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.leads>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.leads>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmLeadsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.leads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.leads>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.leads>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.leads>['patch']>[0]
            options: Parameters<ReturnType<typeof client.crm.leads>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.leads(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmNotesKey(options: Parameters<typeof client.crm.notes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/notes', keyArgs] as const
}

export function useGetCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.notes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.notes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmNotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.notes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmNotesKey() {
  return ['crm', '/crm/notes', 'POST'] as const
}

export function usePostCrmNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.notes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.notes.post>[0]
      options: Parameters<typeof client.crm.notes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.notes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.notes.post>[0]
        options: Parameters<typeof client.crm.notes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.notes.post>[0]
            options: Parameters<typeof client.crm.notes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmNotesIdKey(
  params: Parameters<typeof client.crm.notes>[0],
  options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/notes/{id}', params, keyArgs] as const
}

export function useGetCrmNotesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmNotesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.notes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmNotesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.notes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmNotesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.notes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmNotesIdKey() {
  return ['crm', '/crm/notes/{id}', 'DELETE'] as const
}

export function useDeleteCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmNotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.notes>['delete']>[0]
            options: Parameters<ReturnType<typeof client.crm.notes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.notes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmNotesIdKey() {
  return ['crm', '/crm/notes/{id}', 'PATCH'] as const
}

export function usePatchCrmNotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.notes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmNotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.notes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.notes>['patch']>[0]
            options: Parameters<ReturnType<typeof client.crm.notes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.notes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmOpportunitiesKey(
  options: Parameters<typeof client.crm.opportunities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/opportunities', keyArgs] as const
}

export function useGetCrmOpportunities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.opportunities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.opportunities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmOpportunitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.opportunities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.opportunities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmOpportunities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.opportunities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.opportunities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmOpportunitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.opportunities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.opportunities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmOpportunitiesKey() {
  return ['crm', '/crm/opportunities', 'POST'] as const
}

export function usePostCrmOpportunities<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.opportunities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.opportunities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.opportunities.post>[0]
      options: Parameters<typeof client.crm.opportunities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmOpportunitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.opportunities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.opportunities.post>[0]
        options: Parameters<typeof client.crm.opportunities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.opportunities.post>[0]
            options: Parameters<typeof client.crm.opportunities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.opportunities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmOpportunitiesIdKey(
  params: Parameters<typeof client.crm.opportunities>[0],
  options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/opportunities/{id}', params, keyArgs] as const
}

export function useGetCrmOpportunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmOpportunitiesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.opportunities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmOpportunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.opportunities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmOpportunitiesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.opportunities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmOpportunitiesIdKey() {
  return ['crm', '/crm/opportunities/{id}', 'DELETE'] as const
}

export function useDeleteCrmOpportunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmOpportunitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[0]
            options: Parameters<ReturnType<typeof client.crm.opportunities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.opportunities(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmOpportunitiesIdKey() {
  return ['crm', '/crm/opportunities/{id}', 'PATCH'] as const
}

export function usePatchCrmOpportunitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.opportunities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmOpportunitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.opportunities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[0]
            options: Parameters<ReturnType<typeof client.crm.opportunities>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.opportunities(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmPipelinesKey(options: Parameters<typeof client.crm.pipelines.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/pipelines', keyArgs] as const
}

export function useGetCrmPipelines<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.pipelines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelines<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.pipelines.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.pipelines.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmPipelinesKey() {
  return ['crm', '/crm/pipelines', 'POST'] as const
}

export function usePostCrmPipelines<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.pipelines.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.pipelines.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.pipelines.post>[0]
      options: Parameters<typeof client.crm.pipelines.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmPipelinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.pipelines.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.pipelines.post>[0]
        options: Parameters<typeof client.crm.pipelines.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.pipelines.post>[0]
            options: Parameters<typeof client.crm.pipelines.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmPipelinesIdKey(
  params: Parameters<typeof client.crm.pipelines>[0],
  options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/pipelines/{id}', params, keyArgs] as const
}

export function useGetCrmPipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmPipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.pipelines>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmPipelinesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.pipelines(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmPipelinesIdKey() {
  return ['crm', '/crm/pipelines/{id}', 'DELETE'] as const
}

export function useDeleteCrmPipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmPipelinesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[0]
            options: Parameters<ReturnType<typeof client.crm.pipelines>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmPipelinesIdKey() {
  return ['crm', '/crm/pipelines/{id}', 'PATCH'] as const
}

export function usePatchCrmPipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.pipelines>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmPipelinesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.pipelines>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[0]
            options: Parameters<ReturnType<typeof client.crm.pipelines>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.pipelines(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmUsersKey(options: Parameters<typeof client.crm.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/users', keyArgs] as const
}

export function useGetCrmUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.crm.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.crm.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmUsersKey() {
  return ['crm', '/crm/users', 'POST'] as const
}

export function usePostCrmUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.crm.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.crm.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.crm.users.post>[0]
      options: Parameters<typeof client.crm.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.crm.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.crm.users.post>[0]
        options: Parameters<typeof client.crm.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.crm.users.post>[0]
            options: Parameters<typeof client.crm.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmUsersIdKey(
  params: Parameters<typeof client.crm.users>[0],
  options: Parameters<ReturnType<typeof client.crm.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/users/{id}', params, keyArgs] as const
}

export function useGetCrmUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmUsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.crm.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.crm.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmUsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmUsersIdKey() {
  return ['crm', '/crm/users/{id}', 'DELETE'] as const
}

export function useDeleteCrmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.users>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmUsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.crm.users>['delete']>[0]
        options: Parameters<ReturnType<typeof client.crm.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.crm.users>['delete']>[0]
            options: Parameters<ReturnType<typeof client.crm.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmUsersIdKey() {
  return ['crm', '/crm/users/{id}', 'PATCH'] as const
}

export function usePatchCrmUsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.crm.users>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.crm.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.users>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmUsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.crm.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.crm.users>['patch']>[0]
        options: Parameters<ReturnType<typeof client.crm.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.crm.users>['patch']>[0]
            options: Parameters<ReturnType<typeof client.crm.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
