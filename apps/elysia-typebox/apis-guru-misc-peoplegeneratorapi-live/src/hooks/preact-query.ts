import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAddressQueryKey() {
  return ['api', '/api/address'] as const
}

export function getApiAddressQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(options?: Parameters<typeof client.api.address.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAddressQueryKey>
  >({
    queryKey: getApiAddressQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.address.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAddress<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.address.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAddress<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.address.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAddressQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAddressIndexQueryKey() {
  return ['api', '/api/address/'] as const
}

export function getApiAddressIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(options?: Parameters<typeof client.api.address.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAddressIndexQueryKey>
  >({
    queryKey: getApiAddressIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.address.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAddressIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAddressIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.address.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAddressIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAddressIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAddressIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.address.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAddressIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLifestoryQueryKey() {
  return ['api', '/api/lifestory'] as const
}

export function getApiLifestoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lifestory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLifestoryQueryKey>
  >({
    queryKey: getApiLifestoryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lifestory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLifestory<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLifestoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lifestory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLifestoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLifestory<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLifestoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lifestory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLifestoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiLifestoryIndexQueryKey() {
  return ['api', '/api/lifestory/'] as const
}

export function getApiLifestoryIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(options?: Parameters<typeof client.api.lifestory.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiLifestoryIndexQueryKey>
  >({
    queryKey: getApiLifestoryIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.lifestory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLifestoryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLifestoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lifestory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiLifestoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiLifestoryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiLifestoryIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lifestory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiLifestoryIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonQueryKey() {
  return ['api', '/api/person'] as const
}

export function getApiPersonQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonQueryKey>
  >({
    queryKey: getApiPersonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPerson<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPerson<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonIndexQueryKey() {
  return ['api', '/api/person/'] as const
}

export function getApiPersonIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonIndexQueryKey>
  >({
    queryKey: getApiPersonIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonAgeQueryKey() {
  return ['api', '/api/person/age'] as const
}

export function getApiPersonAgeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.age.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonAgeQueryKey>
  >({
    queryKey: getApiPersonAgeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.age.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonAge<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonAgeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.age.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonAgeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonAge<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonAgeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.age.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonAgeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonAgeIndexQueryKey() {
  return ['api', '/api/person/age/'] as const
}

export function getApiPersonAgeIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.age.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonAgeIndexQueryKey>
  >({
    queryKey: getApiPersonAgeIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.age.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonAgeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonAgeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.age.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonAgeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonAgeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonAgeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.age.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonAgeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonBloodtypeQueryKey() {
  return ['api', '/api/person/bloodtype'] as const
}

export function getApiPersonBloodtypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.bloodtype.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonBloodtypeQueryKey>
  >({
    queryKey: getApiPersonBloodtypeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.bloodtype.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonBloodtype<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonBloodtypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.bloodtype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonBloodtypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonBloodtype<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonBloodtypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.bloodtype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonBloodtypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonBloodtypeIndexQueryKey() {
  return ['api', '/api/person/bloodtype/'] as const
}

export function getApiPersonBloodtypeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.bloodtype.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonBloodtypeIndexQueryKey>
  >({
    queryKey: getApiPersonBloodtypeIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.bloodtype.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonBloodtypeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonBloodtypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.bloodtype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonBloodtypeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonBloodtypeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonBloodtypeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.bloodtype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonBloodtypeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonCreditcardnumberQueryKey() {
  return ['api', '/api/person/creditcardnumber'] as const
}

export function getApiPersonCreditcardnumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.person.creditcardnumber.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonCreditcardnumberQueryKey>
  >({
    queryKey: getApiPersonCreditcardnumberQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.creditcardnumber.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonCreditcardnumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonCreditcardnumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditcardnumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonCreditcardnumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonCreditcardnumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonCreditcardnumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditcardnumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonCreditcardnumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonCreditcardnumberIndexQueryKey() {
  return ['api', '/api/person/creditcardnumber/'] as const
}

export function getApiPersonCreditcardnumberIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.person.creditcardnumber.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonCreditcardnumberIndexQueryKey>
  >({
    queryKey: getApiPersonCreditcardnumberIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.creditcardnumber.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonCreditcardnumberIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonCreditcardnumberIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditcardnumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPersonCreditcardnumberIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPersonCreditcardnumberIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonCreditcardnumberIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditcardnumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPersonCreditcardnumberIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPersonCreditscoreQueryKey() {
  return ['api', '/api/person/creditscore'] as const
}

export function getApiPersonCreditscoreQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.creditscore.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.creditscore.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.creditscore.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonCreditscoreQueryKey>
  >({
    queryKey: getApiPersonCreditscoreQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.creditscore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonCreditscore<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.creditscore.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonCreditscoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditscore.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonCreditscoreQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonCreditscore<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.creditscore.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonCreditscoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditscore.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonCreditscoreQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonCreditscoreIndexQueryKey() {
  return ['api', '/api/person/creditscore/'] as const
}

export function getApiPersonCreditscoreIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.creditscore.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.creditscore.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.creditscore.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonCreditscoreIndexQueryKey>
  >({
    queryKey: getApiPersonCreditscoreIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.creditscore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonCreditscoreIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.creditscore.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonCreditscoreIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditscore.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonCreditscoreIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonCreditscoreIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.creditscore.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonCreditscoreIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditscore.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonCreditscoreIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonEmailQueryKey() {
  return ['api', '/api/person/email'] as const
}

export function getApiPersonEmailQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.email.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonEmailQueryKey>
  >({
    queryKey: getApiPersonEmailQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonEmail<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonEmail<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonEmailQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonEmailIndexQueryKey() {
  return ['api', '/api/person/email/'] as const
}

export function getApiPersonEmailIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.email.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonEmailIndexQueryKey>
  >({
    queryKey: getApiPersonEmailIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonEmailIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonEmailIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonEmailIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonEmailIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonEmailIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonEmailIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonEyecolorQueryKey() {
  return ['api', '/api/person/eyecolor'] as const
}

export function getApiPersonEyecolorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.eyecolor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonEyecolorQueryKey>
  >({
    queryKey: getApiPersonEyecolorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.eyecolor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonEyecolor<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonEyecolorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.eyecolor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonEyecolorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonEyecolor<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonEyecolorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.eyecolor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonEyecolorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonEyecolorIndexQueryKey() {
  return ['api', '/api/person/eyecolor/'] as const
}

export function getApiPersonEyecolorIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.eyecolor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonEyecolorIndexQueryKey>
  >({
    queryKey: getApiPersonEyecolorIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.eyecolor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonEyecolorIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonEyecolorIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.eyecolor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonEyecolorIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonEyecolorIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonEyecolorIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.eyecolor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonEyecolorIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonGenderQueryKey() {
  return ['api', '/api/person/gender'] as const
}

export function getApiPersonGenderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.gender.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gender.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.gender.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.gender.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonGenderQueryKey>
  >({
    queryKey: getApiPersonGenderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.gender.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonGender<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.gender.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gender.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.gender.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonGenderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonGenderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonGender<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.gender.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gender.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.gender.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonGenderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonGenderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonGenderIndexQueryKey() {
  return ['api', '/api/person/gender/'] as const
}

export function getApiPersonGenderIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.gender.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gender.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.gender.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.gender.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonGenderIndexQueryKey>
  >({
    queryKey: getApiPersonGenderIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.gender.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonGenderIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.gender.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gender.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.gender.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonGenderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonGenderIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonGenderIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.gender.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gender.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.gender.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonGenderIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonGenderIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonGpaQueryKey() {
  return ['api', '/api/person/gpa'] as const
}

export function getApiPersonGpaQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.gpa.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonGpaQueryKey>
  >({
    queryKey: getApiPersonGpaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.gpa.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonGpa<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonGpaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gpa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonGpaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonGpa<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonGpaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gpa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonGpaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonGpaIndexQueryKey() {
  return ['api', '/api/person/gpa/'] as const
}

export function getApiPersonGpaIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.gpa.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonGpaIndexQueryKey>
  >({
    queryKey: getApiPersonGpaIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.gpa.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonGpaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonGpaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gpa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonGpaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonGpaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonGpaIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gpa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonGpaIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonHaschildrenQueryKey() {
  return ['api', '/api/person/haschildren'] as const
}

export function getApiPersonHaschildrenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.haschildren.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.haschildren.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.haschildren.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonHaschildrenQueryKey>
  >({
    queryKey: getApiPersonHaschildrenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.haschildren.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonHaschildren<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.haschildren.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHaschildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.haschildren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonHaschildrenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonHaschildren<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.haschildren.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHaschildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.haschildren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonHaschildrenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonHaschildrenIndexQueryKey() {
  return ['api', '/api/person/haschildren/'] as const
}

export function getApiPersonHaschildrenIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.haschildren.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.haschildren.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.haschildren.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonHaschildrenIndexQueryKey>
  >({
    queryKey: getApiPersonHaschildrenIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.haschildren.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonHaschildrenIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.haschildren.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHaschildrenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.haschildren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonHaschildrenIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonHaschildrenIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.haschildren.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHaschildrenIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.haschildren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonHaschildrenIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonHasdegreeQueryKey() {
  return ['api', '/api/person/hasdegree'] as const
}

export function getApiPersonHasdegreeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.hasdegree.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonHasdegreeQueryKey>
  >({
    queryKey: getApiPersonHasdegreeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.hasdegree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonHasdegree<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHasdegreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.hasdegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonHasdegreeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonHasdegree<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHasdegreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.hasdegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonHasdegreeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonHasdegreeIndexQueryKey() {
  return ['api', '/api/person/hasdegree/'] as const
}

export function getApiPersonHasdegreeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.hasdegree.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonHasdegreeIndexQueryKey>
  >({
    queryKey: getApiPersonHasdegreeIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.hasdegree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonHasdegreeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHasdegreeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.hasdegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonHasdegreeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonHasdegreeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHasdegreeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.hasdegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonHasdegreeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonHeightQueryKey() {
  return ['api', '/api/person/height'] as const
}

export function getApiPersonHeightQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.height.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.height.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.height.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonHeightQueryKey>
  >({
    queryKey: getApiPersonHeightQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.height.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonHeight<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.height.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.height.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHeightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.height.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonHeightQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonHeight<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.height.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.height.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHeightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.height.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonHeightQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonHeightIndexQueryKey() {
  return ['api', '/api/person/height/'] as const
}

export function getApiPersonHeightIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.height.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.height.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.height.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonHeightIndexQueryKey>
  >({
    queryKey: getApiPersonHeightIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.height.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonHeightIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.height.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.height.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHeightIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.height.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonHeightIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonHeightIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.height.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.height.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonHeightIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.height.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonHeightIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonIncomeQueryKey() {
  return ['api', '/api/person/income'] as const
}

export function getApiPersonIncomeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.income.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.income.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.income.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonIncomeQueryKey>
  >({
    queryKey: getApiPersonIncomeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.income.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonIncome<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.income.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.income.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonIncomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.income.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonIncomeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonIncome<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.income.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.income.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonIncomeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.income.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonIncomeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonIncomeIndexQueryKey() {
  return ['api', '/api/person/income/'] as const
}

export function getApiPersonIncomeIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.income.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.income.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.income.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonIncomeIndexQueryKey>
  >({
    queryKey: getApiPersonIncomeIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.income.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonIncomeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.income.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.income.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonIncomeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.income.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonIncomeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonIncomeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.income.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.income.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonIncomeIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.income.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonIncomeIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonJobQueryKey() {
  return ['api', '/api/person/job'] as const
}

export function getApiPersonJobQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.job.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonJobQueryKey>
  >({
    queryKey: getApiPersonJobQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.job.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonJob<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonJobQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.job.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonJobQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonJob<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonJobQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.job.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonJobQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonJobIndexQueryKey() {
  return ['api', '/api/person/job/'] as const
}

export function getApiPersonJobIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.job.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonJobIndexQueryKey>
  >({
    queryKey: getApiPersonJobIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.job.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonJobIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonJobIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.job.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonJobIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonJobIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonJobIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.job.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonJobIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonMaritalstatusQueryKey() {
  return ['api', '/api/person/maritalstatus'] as const
}

export function getApiPersonMaritalstatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.maritalstatus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonMaritalstatusQueryKey>
  >({
    queryKey: getApiPersonMaritalstatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.maritalstatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonMaritalstatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonMaritalstatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.maritalstatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonMaritalstatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonMaritalstatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonMaritalstatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.maritalstatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonMaritalstatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonMaritalstatusIndexQueryKey() {
  return ['api', '/api/person/maritalstatus/'] as const
}

export function getApiPersonMaritalstatusIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.maritalstatus.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonMaritalstatusIndexQueryKey>
  >({
    queryKey: getApiPersonMaritalstatusIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.maritalstatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonMaritalstatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonMaritalstatusIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.maritalstatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPersonMaritalstatusIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPersonMaritalstatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonMaritalstatusIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.maritalstatus.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPersonMaritalstatusIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPersonNameQueryKey() {
  return ['api', '/api/person/name'] as const
}

export function getApiPersonNameQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.name.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonNameQueryKey>
  >({
    queryKey: getApiPersonNameQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonName<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonName<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonNameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonNameIndexQueryKey() {
  return ['api', '/api/person/name/'] as const
}

export function getApiPersonNameIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.name.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonNameIndexQueryKey>
  >({
    queryKey: getApiPersonNameIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonNameIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonNameIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonNameIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonNameIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonPoliticalleaningQueryKey() {
  return ['api', '/api/person/politicalleaning'] as const
}

export function getApiPersonPoliticalleaningQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.person.politicalleaning.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonPoliticalleaningQueryKey>
  >({
    queryKey: getApiPersonPoliticalleaningQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.politicalleaning.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonPoliticalleaning<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonPoliticalleaningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.politicalleaning.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonPoliticalleaningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonPoliticalleaning<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonPoliticalleaningQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.politicalleaning.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonPoliticalleaningQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonPoliticalleaningIndexQueryKey() {
  return ['api', '/api/person/politicalleaning/'] as const
}

export function getApiPersonPoliticalleaningIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.person.politicalleaning.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonPoliticalleaningIndexQueryKey>
  >({
    queryKey: getApiPersonPoliticalleaningIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.politicalleaning.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonPoliticalleaningIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonPoliticalleaningIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.politicalleaning.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPersonPoliticalleaningIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPersonPoliticalleaningIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonPoliticalleaningIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.politicalleaning.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPersonPoliticalleaningIndexQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPersonReligionQueryKey() {
  return ['api', '/api/person/religion'] as const
}

export function getApiPersonReligionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.religion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.religion.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.religion.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.religion.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonReligionQueryKey>
  >({
    queryKey: getApiPersonReligionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.religion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonReligion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.religion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.religion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.religion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonReligionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.religion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonReligionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonReligion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.religion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.religion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.religion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonReligionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.religion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonReligionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonReligionIndexQueryKey() {
  return ['api', '/api/person/religion/'] as const
}

export function getApiPersonReligionIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.religion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.religion.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.religion.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.religion.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonReligionIndexQueryKey>
  >({
    queryKey: getApiPersonReligionIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.religion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonReligionIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.religion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.religion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.religion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonReligionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.religion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonReligionIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonReligionIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.religion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.religion.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.religion.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonReligionIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.religion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonReligionIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonUsernameQueryKey() {
  return ['api', '/api/person/username'] as const
}

export function getApiPersonUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.username.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.username.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.username.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.username.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonUsernameQueryKey>
  >({
    queryKey: getApiPersonUsernameQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.username.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonUsername<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.username.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.username.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.username.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonUsernameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonUsername<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.username.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.username.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.username.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonUsernameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonUsernameIndexQueryKey() {
  return ['api', '/api/person/username/'] as const
}

export function getApiPersonUsernameIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.username.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.username.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.username.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.username.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonUsernameIndexQueryKey>
  >({
    queryKey: getApiPersonUsernameIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.username.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonUsernameIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.username.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.username.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.username.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonUsernameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonUsernameIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonUsernameIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.username.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.username.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.person.username.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonUsernameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonUsernameIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonWeightQueryKey() {
  return ['api', '/api/person/weight'] as const
}

export function getApiPersonWeightQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.weight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.weight.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.weight.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.weight.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonWeightQueryKey>
  >({
    queryKey: getApiPersonWeightQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.weight.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonWeight<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.weight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.weight.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.weight.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonWeightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.weight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonWeightQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonWeight<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.weight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.weight.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.weight.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonWeightQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.weight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonWeightQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonWeightIndexQueryKey() {
  return ['api', '/api/person/weight/'] as const
}

export function getApiPersonWeightIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.weight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.weight.get>>['error'], null>,
>(options?: Parameters<typeof client.api.person.weight.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.person.weight.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonWeightIndexQueryKey>
  >({
    queryKey: getApiPersonWeightIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.person.weight.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonWeightIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.weight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.weight.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.weight.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonWeightIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.weight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonWeightIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonWeightIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.weight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.weight.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.person.weight.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonWeightIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.weight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonWeightIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonNumberQueryKey(params: Parameters<typeof client.api.person>[0]) {
  return ['api', '/api/person/{number}', params] as const
}

export function getApiPersonNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.person>[0],
  options?: Parameters<ReturnType<typeof client.api.person>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonNumberQueryKey>
  >({
    queryKey: getApiPersonNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .person(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.person>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.person>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPersonNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPersonNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.person>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.person>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPersonNumberQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiPersonNumberIndexQueryKey(params: Parameters<typeof client.api.person>[0]) {
  return ['api', '/api/person/{number}/', params] as const
}

export function getApiPersonNumberIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.person>[0],
  options?: Parameters<ReturnType<typeof client.api.person>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPersonNumberIndexQueryKey>
  >({
    queryKey: getApiPersonNumberIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .person(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiPersonNumberIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.person>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonNumberIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.person>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiPersonNumberIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiPersonNumberIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.person>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPersonNumberIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.person>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiPersonNumberIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
