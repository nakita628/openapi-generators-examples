import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAddressQueryKey() {
  return ['api', '/api/address'] as const
}

export function getApiAddressQueryOptions(options?: Parameters<typeof client.api.address.get>[0]) {
  return {
    queryKey: getApiAddressQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.address.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAddress<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.address.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAddressQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.address.get({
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

export function getApiAddressIndexQueryKey() {
  return ['api', '/api/address/'] as const
}

export function getApiAddressIndexQueryOptions(
  options?: Parameters<typeof client.api.address.get>[0],
) {
  return {
    queryKey: getApiAddressIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.address.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAddressIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAddressIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.address.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAddressIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.address.get({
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

export function getApiLifestoryQueryKey() {
  return ['api', '/api/lifestory'] as const
}

export function getApiLifestoryQueryOptions(
  options?: Parameters<typeof client.api.lifestory.get>[0],
) {
  return {
    queryKey: getApiLifestoryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lifestory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLifestory<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLifestoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lifestory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLifestoryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lifestory.get({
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

export function getApiLifestoryIndexQueryKey() {
  return ['api', '/api/lifestory/'] as const
}

export function getApiLifestoryIndexQueryOptions(
  options?: Parameters<typeof client.api.lifestory.get>[0],
) {
  return {
    queryKey: getApiLifestoryIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.lifestory.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiLifestoryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
          ReturnType<typeof getApiLifestoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lifestory.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiLifestoryIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.lifestory.get({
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

export function getApiPersonQueryKey() {
  return ['api', '/api/person'] as const
}

export function getApiPersonQueryOptions(options?: Parameters<typeof client.api.person.get>[0]) {
  return {
    queryKey: getApiPersonQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPerson<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.get({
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

export function getApiPersonIndexQueryKey() {
  return ['api', '/api/person/'] as const
}

export function getApiPersonIndexQueryOptions(
  options?: Parameters<typeof client.api.person.get>[0],
) {
  return {
    queryKey: getApiPersonIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.get({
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

export function getApiPersonAgeQueryKey() {
  return ['api', '/api/person/age'] as const
}

export function getApiPersonAgeQueryOptions(
  options?: Parameters<typeof client.api.person.age.get>[0],
) {
  return {
    queryKey: getApiPersonAgeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.age.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonAge<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonAgeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.age.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonAgeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.age.get({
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

export function getApiPersonAgeIndexQueryKey() {
  return ['api', '/api/person/age/'] as const
}

export function getApiPersonAgeIndexQueryOptions(
  options?: Parameters<typeof client.api.person.age.get>[0],
) {
  return {
    queryKey: getApiPersonAgeIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.age.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonAgeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonAgeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.age.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonAgeIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.age.get({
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

export function getApiPersonBloodtypeQueryKey() {
  return ['api', '/api/person/bloodtype'] as const
}

export function getApiPersonBloodtypeQueryOptions(
  options?: Parameters<typeof client.api.person.bloodtype.get>[0],
) {
  return {
    queryKey: getApiPersonBloodtypeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.bloodtype.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonBloodtypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.bloodtype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonBloodtypeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.bloodtype.get({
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

export function getApiPersonBloodtypeIndexQueryKey() {
  return ['api', '/api/person/bloodtype/'] as const
}

export function getApiPersonBloodtypeIndexQueryOptions(
  options?: Parameters<typeof client.api.person.bloodtype.get>[0],
) {
  return {
    queryKey: getApiPersonBloodtypeIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.bloodtype.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonBloodtypeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.bloodtype.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonBloodtypeIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.bloodtype.get({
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

export function getApiPersonCreditcardnumberQueryKey() {
  return ['api', '/api/person/creditcardnumber'] as const
}

export function getApiPersonCreditcardnumberQueryOptions(
  options?: Parameters<typeof client.api.person.creditcardnumber.get>[0],
) {
  return {
    queryKey: getApiPersonCreditcardnumberQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.creditcardnumber.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonCreditcardnumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiPersonCreditcardnumberQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.creditcardnumber.get({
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

export function getApiPersonCreditcardnumberIndexQueryKey() {
  return ['api', '/api/person/creditcardnumber/'] as const
}

export function getApiPersonCreditcardnumberIndexQueryOptions(
  options?: Parameters<typeof client.api.person.creditcardnumber.get>[0],
) {
  return {
    queryKey: getApiPersonCreditcardnumberIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.creditcardnumber.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonCreditcardnumberIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiPersonCreditcardnumberIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.creditcardnumber.get({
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

export function getApiPersonCreditscoreQueryKey() {
  return ['api', '/api/person/creditscore'] as const
}

export function getApiPersonCreditscoreQueryOptions(
  options?: Parameters<typeof client.api.person.creditscore.get>[0],
) {
  return {
    queryKey: getApiPersonCreditscoreQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.creditscore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonCreditscoreQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditscore.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonCreditscoreQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.creditscore.get({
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

export function getApiPersonCreditscoreIndexQueryKey() {
  return ['api', '/api/person/creditscore/'] as const
}

export function getApiPersonCreditscoreIndexQueryOptions(
  options?: Parameters<typeof client.api.person.creditscore.get>[0],
) {
  return {
    queryKey: getApiPersonCreditscoreIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.creditscore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonCreditscoreIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditscore.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonCreditscoreIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.creditscore.get({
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

export function getApiPersonEmailQueryKey() {
  return ['api', '/api/person/email'] as const
}

export function getApiPersonEmailQueryOptions(
  options?: Parameters<typeof client.api.person.email.get>[0],
) {
  return {
    queryKey: getApiPersonEmailQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonEmail<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonEmailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonEmailQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.email.get({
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

export function getApiPersonEmailIndexQueryKey() {
  return ['api', '/api/person/email/'] as const
}

export function getApiPersonEmailIndexQueryOptions(
  options?: Parameters<typeof client.api.person.email.get>[0],
) {
  return {
    queryKey: getApiPersonEmailIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonEmailIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonEmailIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.email.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonEmailIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.email.get({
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

export function getApiPersonEyecolorQueryKey() {
  return ['api', '/api/person/eyecolor'] as const
}

export function getApiPersonEyecolorQueryOptions(
  options?: Parameters<typeof client.api.person.eyecolor.get>[0],
) {
  return {
    queryKey: getApiPersonEyecolorQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.eyecolor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonEyecolorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.eyecolor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonEyecolorQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.eyecolor.get({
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

export function getApiPersonEyecolorIndexQueryKey() {
  return ['api', '/api/person/eyecolor/'] as const
}

export function getApiPersonEyecolorIndexQueryOptions(
  options?: Parameters<typeof client.api.person.eyecolor.get>[0],
) {
  return {
    queryKey: getApiPersonEyecolorIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.eyecolor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonEyecolorIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.eyecolor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonEyecolorIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.eyecolor.get({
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

export function getApiPersonGenderQueryKey() {
  return ['api', '/api/person/gender'] as const
}

export function getApiPersonGenderQueryOptions(
  options?: Parameters<typeof client.api.person.gender.get>[0],
) {
  return {
    queryKey: getApiPersonGenderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.gender.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.gender.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.gender.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonGenderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonGenderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.gender.get({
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

export function getApiPersonGenderIndexQueryKey() {
  return ['api', '/api/person/gender/'] as const
}

export function getApiPersonGenderIndexQueryOptions(
  options?: Parameters<typeof client.api.person.gender.get>[0],
) {
  return {
    queryKey: getApiPersonGenderIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.gender.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.gender.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.gender.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonGenderIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonGenderIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.gender.get({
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

export function getApiPersonGpaQueryKey() {
  return ['api', '/api/person/gpa'] as const
}

export function getApiPersonGpaQueryOptions(
  options?: Parameters<typeof client.api.person.gpa.get>[0],
) {
  return {
    queryKey: getApiPersonGpaQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.gpa.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonGpa<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonGpaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gpa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonGpaQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.gpa.get({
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

export function getApiPersonGpaIndexQueryKey() {
  return ['api', '/api/person/gpa/'] as const
}

export function getApiPersonGpaIndexQueryOptions(
  options?: Parameters<typeof client.api.person.gpa.get>[0],
) {
  return {
    queryKey: getApiPersonGpaIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.gpa.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonGpaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonGpaIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gpa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonGpaIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.gpa.get({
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

export function getApiPersonHaschildrenQueryKey() {
  return ['api', '/api/person/haschildren'] as const
}

export function getApiPersonHaschildrenQueryOptions(
  options?: Parameters<typeof client.api.person.haschildren.get>[0],
) {
  return {
    queryKey: getApiPersonHaschildrenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.haschildren.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonHaschildrenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.haschildren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonHaschildrenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.haschildren.get({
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

export function getApiPersonHaschildrenIndexQueryKey() {
  return ['api', '/api/person/haschildren/'] as const
}

export function getApiPersonHaschildrenIndexQueryOptions(
  options?: Parameters<typeof client.api.person.haschildren.get>[0],
) {
  return {
    queryKey: getApiPersonHaschildrenIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.haschildren.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonHaschildrenIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.haschildren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonHaschildrenIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.haschildren.get({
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

export function getApiPersonHasdegreeQueryKey() {
  return ['api', '/api/person/hasdegree'] as const
}

export function getApiPersonHasdegreeQueryOptions(
  options?: Parameters<typeof client.api.person.hasdegree.get>[0],
) {
  return {
    queryKey: getApiPersonHasdegreeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.hasdegree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonHasdegreeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.hasdegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonHasdegreeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.hasdegree.get({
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

export function getApiPersonHasdegreeIndexQueryKey() {
  return ['api', '/api/person/hasdegree/'] as const
}

export function getApiPersonHasdegreeIndexQueryOptions(
  options?: Parameters<typeof client.api.person.hasdegree.get>[0],
) {
  return {
    queryKey: getApiPersonHasdegreeIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.hasdegree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonHasdegreeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.hasdegree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonHasdegreeIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.hasdegree.get({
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

export function getApiPersonHeightQueryKey() {
  return ['api', '/api/person/height'] as const
}

export function getApiPersonHeightQueryOptions(
  options?: Parameters<typeof client.api.person.height.get>[0],
) {
  return {
    queryKey: getApiPersonHeightQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.height.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.height.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.height.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonHeightQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.height.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonHeightQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.height.get({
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

export function getApiPersonHeightIndexQueryKey() {
  return ['api', '/api/person/height/'] as const
}

export function getApiPersonHeightIndexQueryOptions(
  options?: Parameters<typeof client.api.person.height.get>[0],
) {
  return {
    queryKey: getApiPersonHeightIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.height.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.height.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.height.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonHeightIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.height.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonHeightIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.height.get({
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

export function getApiPersonIncomeQueryKey() {
  return ['api', '/api/person/income'] as const
}

export function getApiPersonIncomeQueryOptions(
  options?: Parameters<typeof client.api.person.income.get>[0],
) {
  return {
    queryKey: getApiPersonIncomeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.income.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.income.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.income.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonIncomeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.income.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonIncomeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.income.get({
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

export function getApiPersonIncomeIndexQueryKey() {
  return ['api', '/api/person/income/'] as const
}

export function getApiPersonIncomeIndexQueryOptions(
  options?: Parameters<typeof client.api.person.income.get>[0],
) {
  return {
    queryKey: getApiPersonIncomeIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.income.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.income.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.income.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonIncomeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.income.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonIncomeIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.income.get({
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

export function getApiPersonJobQueryKey() {
  return ['api', '/api/person/job'] as const
}

export function getApiPersonJobQueryOptions(
  options?: Parameters<typeof client.api.person.job.get>[0],
) {
  return {
    queryKey: getApiPersonJobQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.job.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonJob<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonJobQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.job.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonJobQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.job.get({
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

export function getApiPersonJobIndexQueryKey() {
  return ['api', '/api/person/job/'] as const
}

export function getApiPersonJobIndexQueryOptions(
  options?: Parameters<typeof client.api.person.job.get>[0],
) {
  return {
    queryKey: getApiPersonJobIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.job.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonJobIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonJobIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.job.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonJobIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.job.get({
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

export function getApiPersonMaritalstatusQueryKey() {
  return ['api', '/api/person/maritalstatus'] as const
}

export function getApiPersonMaritalstatusQueryOptions(
  options?: Parameters<typeof client.api.person.maritalstatus.get>[0],
) {
  return {
    queryKey: getApiPersonMaritalstatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.maritalstatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonMaritalstatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiPersonMaritalstatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.maritalstatus.get({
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

export function getApiPersonMaritalstatusIndexQueryKey() {
  return ['api', '/api/person/maritalstatus/'] as const
}

export function getApiPersonMaritalstatusIndexQueryOptions(
  options?: Parameters<typeof client.api.person.maritalstatus.get>[0],
) {
  return {
    queryKey: getApiPersonMaritalstatusIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.maritalstatus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonMaritalstatusIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiPersonMaritalstatusIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.maritalstatus.get({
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

export function getApiPersonNameQueryKey() {
  return ['api', '/api/person/name'] as const
}

export function getApiPersonNameQueryOptions(
  options?: Parameters<typeof client.api.person.name.get>[0],
) {
  return {
    queryKey: getApiPersonNameQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonName<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonNameQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.name.get({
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

export function getApiPersonNameIndexQueryKey() {
  return ['api', '/api/person/name/'] as const
}

export function getApiPersonNameIndexQueryOptions(
  options?: Parameters<typeof client.api.person.name.get>[0],
) {
  return {
    queryKey: getApiPersonNameIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.name.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonNameIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPersonNameIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.name.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonNameIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.name.get({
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

export function getApiPersonPoliticalleaningQueryKey() {
  return ['api', '/api/person/politicalleaning'] as const
}

export function getApiPersonPoliticalleaningQueryOptions(
  options?: Parameters<typeof client.api.person.politicalleaning.get>[0],
) {
  return {
    queryKey: getApiPersonPoliticalleaningQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.politicalleaning.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonPoliticalleaningQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiPersonPoliticalleaningQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.politicalleaning.get({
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

export function getApiPersonPoliticalleaningIndexQueryKey() {
  return ['api', '/api/person/politicalleaning/'] as const
}

export function getApiPersonPoliticalleaningIndexQueryOptions(
  options?: Parameters<typeof client.api.person.politicalleaning.get>[0],
) {
  return {
    queryKey: getApiPersonPoliticalleaningIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.politicalleaning.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonPoliticalleaningIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiPersonPoliticalleaningIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.politicalleaning.get({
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

export function getApiPersonReligionQueryKey() {
  return ['api', '/api/person/religion'] as const
}

export function getApiPersonReligionQueryOptions(
  options?: Parameters<typeof client.api.person.religion.get>[0],
) {
  return {
    queryKey: getApiPersonReligionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.religion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.religion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.religion.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonReligionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.religion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonReligionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.religion.get({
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

export function getApiPersonReligionIndexQueryKey() {
  return ['api', '/api/person/religion/'] as const
}

export function getApiPersonReligionIndexQueryOptions(
  options?: Parameters<typeof client.api.person.religion.get>[0],
) {
  return {
    queryKey: getApiPersonReligionIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.religion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.religion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.religion.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonReligionIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.religion.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonReligionIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.religion.get({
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

export function getApiPersonUsernameQueryKey() {
  return ['api', '/api/person/username'] as const
}

export function getApiPersonUsernameQueryOptions(
  options?: Parameters<typeof client.api.person.username.get>[0],
) {
  return {
    queryKey: getApiPersonUsernameQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.username.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.username.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.username.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonUsernameQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.username.get({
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

export function getApiPersonUsernameIndexQueryKey() {
  return ['api', '/api/person/username/'] as const
}

export function getApiPersonUsernameIndexQueryOptions(
  options?: Parameters<typeof client.api.person.username.get>[0],
) {
  return {
    queryKey: getApiPersonUsernameIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.username.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.username.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.username.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonUsernameIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.username.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonUsernameIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.username.get({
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

export function getApiPersonWeightQueryKey() {
  return ['api', '/api/person/weight'] as const
}

export function getApiPersonWeightQueryOptions(
  options?: Parameters<typeof client.api.person.weight.get>[0],
) {
  return {
    queryKey: getApiPersonWeightQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.weight.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.weight.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.weight.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonWeightQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.weight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonWeightQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.weight.get({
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

export function getApiPersonWeightIndexQueryKey() {
  return ['api', '/api/person/weight/'] as const
}

export function getApiPersonWeightIndexQueryOptions(
  options?: Parameters<typeof client.api.person.weight.get>[0],
) {
  return {
    queryKey: getApiPersonWeightIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.person.weight.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.weight.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.person.weight.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonWeightIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.weight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPersonWeightIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.person.weight.get({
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

export function getApiPersonNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.person>[0]>,
) {
  return ['api', '/api/person/{number}', toValue(params)] as const
}

export function getApiPersonNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.person>[0]>,
  options?: Parameters<ReturnType<typeof client.api.person>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPersonNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .person(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.person>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPersonNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .person(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPersonNumberIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.person>[0]>,
) {
  return ['api', '/api/person/{number}/', toValue(params)] as const
}

export function getApiPersonNumberIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.person>[0]>,
  options?: Parameters<ReturnType<typeof client.api.person>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPersonNumberIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .person(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPersonNumberIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.person>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPersonNumberIndexQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiPersonNumberIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .person(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
