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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ContactGroupsQueryKey(
  options?: Parameters<typeof client.v1.contactGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/contactGroups', keyArgs] as const
}

export function getV1ContactGroupsQueryOptions(
  options?: Parameters<typeof client.v1.contactGroups.get>[0],
) {
  return {
    queryKey: getV1ContactGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.contactGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ContactGroups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.contactGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.contactGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.contactGroups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.contactGroups.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ContactGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.contactGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ContactGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.contactGroups.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ContactGroupsMutationKey() {
  return ['v1', '/v1/contactGroups', 'POST'] as const
}

export function getPostV1ContactGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.contactGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.contactGroups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.contactGroups.post>[0]
      options?: Parameters<typeof client.v1.contactGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ContactGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.contactGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ContactGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.contactGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.contactGroups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.contactGroups.post>[0]
            options?: Parameters<typeof client.v1.contactGroups.post>[1]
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
  const mutationDefaults = getPostV1ContactGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ContactGroupsBatchGetQueryKey(
  options?: Parameters<(typeof client.v1)['contactGroups:batchGet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/contactGroups:batchGet', keyArgs] as const
}

export function getV1ContactGroupsBatchGetQueryOptions(
  options?: Parameters<(typeof client.v1)['contactGroups:batchGet']['get']>[0],
) {
  return {
    queryKey: getV1ContactGroupsBatchGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['contactGroups:batchGet'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ContactGroupsBatchGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['contactGroups:batchGet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['contactGroups:batchGet']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['contactGroups:batchGet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['contactGroups:batchGet']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ContactGroupsBatchGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['contactGroups:batchGet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ContactGroupsBatchGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['contactGroups:batchGet'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OtherContactsQueryKey(
  options?: Parameters<typeof client.v1.otherContacts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/otherContacts', keyArgs] as const
}

export function getV1OtherContactsQueryOptions(
  options?: Parameters<typeof client.v1.otherContacts.get>[0],
) {
  return {
    queryKey: getV1OtherContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.otherContacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OtherContacts<
  TData = Extract<Awaited<ReturnType<typeof client.v1.otherContacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.otherContacts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.otherContacts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.otherContacts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OtherContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.otherContacts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OtherContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.otherContacts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OtherContactsSearchQueryKey(
  options?: Parameters<(typeof client.v1)['otherContacts:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/otherContacts:search', keyArgs] as const
}

export function getV1OtherContactsSearchQueryOptions(
  options?: Parameters<(typeof client.v1)['otherContacts:search']['get']>[0],
) {
  return {
    queryKey: getV1OtherContactsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['otherContacts:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OtherContactsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['otherContacts:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['otherContacts:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['otherContacts:search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['otherContacts:search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OtherContactsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['otherContacts:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OtherContactsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['otherContacts:search'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1PeopleBatchCreateContactsMutationKey() {
  return ['v1', '/v1/people:batchCreateContacts', 'POST'] as const
}

export function getPostV1PeopleBatchCreateContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:batchCreateContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['people:batchCreateContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['people:batchCreateContacts']['post']>[0]
      options?: Parameters<(typeof client.v1)['people:batchCreateContacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PeopleBatchCreateContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['people:batchCreateContacts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PeopleBatchCreateContacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:batchCreateContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:batchCreateContacts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['people:batchCreateContacts']['post']>[0]
            options?: Parameters<(typeof client.v1)['people:batchCreateContacts']['post']>[1]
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
  const mutationDefaults = getPostV1PeopleBatchCreateContactsMutationOptions<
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

export function getPostV1PeopleBatchDeleteContactsMutationKey() {
  return ['v1', '/v1/people:batchDeleteContacts', 'POST'] as const
}

export function getPostV1PeopleBatchDeleteContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:batchDeleteContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['people:batchDeleteContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['people:batchDeleteContacts']['post']>[0]
      options?: Parameters<(typeof client.v1)['people:batchDeleteContacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PeopleBatchDeleteContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['people:batchDeleteContacts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PeopleBatchDeleteContacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:batchDeleteContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:batchDeleteContacts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['people:batchDeleteContacts']['post']>[0]
            options?: Parameters<(typeof client.v1)['people:batchDeleteContacts']['post']>[1]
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
  const mutationDefaults = getPostV1PeopleBatchDeleteContactsMutationOptions<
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

export function getV1PeopleBatchGetQueryKey(
  options?: Parameters<(typeof client.v1)['people:batchGet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/people:batchGet', keyArgs] as const
}

export function getV1PeopleBatchGetQueryOptions(
  options?: Parameters<(typeof client.v1)['people:batchGet']['get']>[0],
) {
  return {
    queryKey: getV1PeopleBatchGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['people:batchGet'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PeopleBatchGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['people:batchGet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:batchGet']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:batchGet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:batchGet']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PeopleBatchGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['people:batchGet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PeopleBatchGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['people:batchGet'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1PeopleBatchUpdateContactsMutationKey() {
  return ['v1', '/v1/people:batchUpdateContacts', 'POST'] as const
}

export function getPostV1PeopleBatchUpdateContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:batchUpdateContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['people:batchUpdateContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['people:batchUpdateContacts']['post']>[0]
      options?: Parameters<(typeof client.v1)['people:batchUpdateContacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PeopleBatchUpdateContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['people:batchUpdateContacts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PeopleBatchUpdateContacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:batchUpdateContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:batchUpdateContacts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['people:batchUpdateContacts']['post']>[0]
            options?: Parameters<(typeof client.v1)['people:batchUpdateContacts']['post']>[1]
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
  const mutationDefaults = getPostV1PeopleBatchUpdateContactsMutationOptions<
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

export function getPostV1PeopleCreateContactMutationKey() {
  return ['v1', '/v1/people:createContact', 'POST'] as const
}

export function getPostV1PeopleCreateContactMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:createContact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['people:createContact']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['people:createContact']['post']>[0]
      options?: Parameters<(typeof client.v1)['people:createContact']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PeopleCreateContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['people:createContact'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PeopleCreateContact<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:createContact']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:createContact']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['people:createContact']['post']>[0]
            options?: Parameters<(typeof client.v1)['people:createContact']['post']>[1]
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
  const mutationDefaults = getPostV1PeopleCreateContactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PeopleListDirectoryPeopleQueryKey(
  options?: Parameters<(typeof client.v1)['people:listDirectoryPeople']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/people:listDirectoryPeople', keyArgs] as const
}

export function getV1PeopleListDirectoryPeopleQueryOptions(
  options?: Parameters<(typeof client.v1)['people:listDirectoryPeople']['get']>[0],
) {
  return {
    queryKey: getV1PeopleListDirectoryPeopleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['people:listDirectoryPeople'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PeopleListDirectoryPeople<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['people:listDirectoryPeople']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:listDirectoryPeople']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:listDirectoryPeople']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:listDirectoryPeople']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PeopleListDirectoryPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['people:listDirectoryPeople']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PeopleListDirectoryPeopleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['people:listDirectoryPeople'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PeopleSearchContactsQueryKey(
  options?: Parameters<(typeof client.v1)['people:searchContacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/people:searchContacts', keyArgs] as const
}

export function getV1PeopleSearchContactsQueryOptions(
  options?: Parameters<(typeof client.v1)['people:searchContacts']['get']>[0],
) {
  return {
    queryKey: getV1PeopleSearchContactsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['people:searchContacts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PeopleSearchContacts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['people:searchContacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:searchContacts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:searchContacts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:searchContacts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PeopleSearchContactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['people:searchContacts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PeopleSearchContactsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['people:searchContacts'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1PeopleSearchDirectoryPeopleQueryKey(
  options?: Parameters<(typeof client.v1)['people:searchDirectoryPeople']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/people:searchDirectoryPeople', keyArgs] as const
}

export function getV1PeopleSearchDirectoryPeopleQueryOptions(
  options?: Parameters<(typeof client.v1)['people:searchDirectoryPeople']['get']>[0],
) {
  return {
    queryKey: getV1PeopleSearchDirectoryPeopleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['people:searchDirectoryPeople'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1PeopleSearchDirectoryPeople<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['people:searchDirectoryPeople']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['people:searchDirectoryPeople']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:searchDirectoryPeople']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['people:searchDirectoryPeople']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1PeopleSearchDirectoryPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['people:searchDirectoryPeople']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1PeopleSearchDirectoryPeopleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['people:searchDirectoryPeople'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ResourceNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{resourceName}', toValue(params), keyArgs] as const
}

export function getV1ResourceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ResourceNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ResourceNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ResourceNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ResourceNameMutationKey() {
  return ['v1', '/v1/{resourceName}', 'PUT'] as const
}

export function getPutV1ResourceNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['put']>[1]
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
  const mutationDefaults = getPutV1ResourceNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1ResourceNameMutationKey() {
  return ['v1', '/v1/{resourceName}', 'DELETE'] as const
}

export function getDeleteV1ResourceNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ResourceNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ResourceNameConnectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{resourceName}/connections', toValue(params), keyArgs] as const
}

export function getV1ResourceNameConnectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['connections']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ResourceNameConnectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ResourceNameConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['connections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ResourceNameConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ResourceNameConnectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .connections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ResourceNameMembersModifyMutationKey() {
  return ['v1', '/v1/{resourceName}/members:modify', 'POST'] as const
}

export function getPostV1ResourceNameMembersModifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['members:modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['members:modify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['members:modify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['members:modify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ResourceNameMembersModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(toValue(params))['members:modify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ResourceNameMembersModify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['members:modify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['members:modify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1>['members:modify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['members:modify']['post']>[1]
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
  const mutationDefaults = getPostV1ResourceNameMembersModifyMutationOptions<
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
