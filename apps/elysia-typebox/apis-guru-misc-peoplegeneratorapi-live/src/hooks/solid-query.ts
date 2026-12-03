import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createApiAddress<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAddressQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.address.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAddressQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiAddressIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.address.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.address.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAddressIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.address.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAddressIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiLifestory<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiLifestoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lifestory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLifestoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiLifestoryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.lifestory.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.lifestory.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiLifestoryIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.lifestory.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiLifestoryIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPerson<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonAge<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonAgeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.age.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonAgeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonAgeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.age.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.age.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonAgeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.age.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonAgeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonBloodtype<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonBloodtypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.bloodtype.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonBloodtypeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonBloodtypeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.bloodtype.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.bloodtype.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonBloodtypeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.bloodtype.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonBloodtypeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonCreditcardnumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonCreditcardnumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditcardnumber.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonCreditcardnumberQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonCreditcardnumberIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditcardnumber.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonCreditcardnumberIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditcardnumber.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPersonCreditcardnumberIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiPersonCreditscore<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.creditscore.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonCreditscoreQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditscore.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonCreditscoreQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonCreditscoreIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.creditscore.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.creditscore.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonCreditscoreIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.creditscore.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonCreditscoreIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonEmail<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonEmailQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.email.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonEmailQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonEmailIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.email.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.email.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonEmailIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.email.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonEmailIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonEyecolor<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonEyecolorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.eyecolor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonEyecolorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonEyecolorIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.eyecolor.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.eyecolor.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonEyecolorIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.eyecolor.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonEyecolorIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonGender<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.gender.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gender.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.gender.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonGenderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gender.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonGenderQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonGenderIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.gender.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gender.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.gender.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonGenderIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gender.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonGenderIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonGpa<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonGpaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gpa.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonGpaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonGpaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.gpa.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.gpa.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonGpaIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.gpa.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonGpaIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonHaschildren<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.haschildren.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonHaschildrenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.haschildren.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonHaschildrenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonHaschildrenIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.haschildren.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.haschildren.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonHaschildrenIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.haschildren.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonHaschildrenIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonHasdegree<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonHasdegreeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.hasdegree.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonHasdegreeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonHasdegreeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.hasdegree.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.hasdegree.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonHasdegreeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.hasdegree.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonHasdegreeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonHeight<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.height.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.height.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonHeightQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.height.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonHeightQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonHeightIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.height.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.height.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonHeightIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.height.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonHeightIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonIncome<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.income.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.income.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonIncomeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.income.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonIncomeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonIncomeIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.income.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.income.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.income.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonIncomeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.income.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonIncomeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonJob<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonJobQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.job.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonJobQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonJobIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.job.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.job.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonJobIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.job.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonJobIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonMaritalstatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonMaritalstatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.maritalstatus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonMaritalstatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonMaritalstatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.maritalstatus.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonMaritalstatusIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.maritalstatus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonMaritalstatusIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonName<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonNameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonNameIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.name.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.person.name.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonNameIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.name.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonNameIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonPoliticalleaning<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonPoliticalleaningQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.politicalleaning.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonPoliticalleaningQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonPoliticalleaningIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.politicalleaning.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonPoliticalleaningIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.politicalleaning.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPersonPoliticalleaningIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createApiPersonReligion<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.religion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.religion.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.religion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonReligionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.religion.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonReligionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonReligionIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.religion.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.religion.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.religion.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonReligionIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.religion.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonReligionIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonUsername<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.username.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.username.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.username.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonUsernameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.username.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonUsernameQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonUsernameIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.username.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.username.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.username.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonUsernameIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.username.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonUsernameIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonWeight<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.weight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.weight.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.weight.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonWeightQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.weight.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonWeightQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonWeightIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.person.weight.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.person.weight.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.person.weight.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonWeightIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.person.weight.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonWeightIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.person>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.person>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPersonNumberQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createApiPersonNumberIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.person>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.person>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiPersonNumberIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.person>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiPersonNumberIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
