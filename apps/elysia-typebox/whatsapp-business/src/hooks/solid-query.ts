import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getWhatsappKey() {
  return ['whatsapp'] as const
}

export function getVersionKey() {
  return ['{Version}'] as const
}

export function getVersionApplicationIDConnectedClientBusinessesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Application-ID}/connected_client_businesses',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionApplicationIDConnectedClientBusinessesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionApplicationIDConnectedClientBusinessesQueryKey>
  >({
    queryKey: getVersionApplicationIDConnectedClientBusinessesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).connected_client_businesses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionApplicationIDConnectedClientBusinesses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionApplicationIDConnectedClientBusinessesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionApplicationIDConnectedClientBusinessesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionApplicationIDWhatsappBusinessSolutionMutationKey() {
  return ['{Version}', '/{Version}/{Application-ID}/whatsapp_business_solution', 'POST'] as const
}

export function getPostVersionApplicationIDWhatsappBusinessSolutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionApplicationIDWhatsappBusinessSolutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_solution.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionApplicationIDWhatsappBusinessSolution<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']
            >[1]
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
    const mutationDefaults = getPostVersionApplicationIDWhatsappBusinessSolutionMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionApplicationIDWhatsappBusinessSolutionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Application-ID}/whatsapp_business_solutions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionApplicationIDWhatsappBusinessSolutionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionApplicationIDWhatsappBusinessSolutionsQueryKey>
  >({
    queryKey: getVersionApplicationIDWhatsappBusinessSolutionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_solutions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionApplicationIDWhatsappBusinessSolutions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionApplicationIDWhatsappBusinessSolutionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionApplicationIDWhatsappBusinessSolutionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionBusinessIDAddPhoneNumbersMutationKey() {
  return ['{Version}', '/{Version}/{Business-ID}/add_phone_numbers', 'POST'] as const
}

export function getPostVersionBusinessIDAddPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionBusinessIDAddPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).add_phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionBusinessIDAddPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']
            >[1]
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
    const mutationDefaults = getPostVersionBusinessIDAddPhoneNumbersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionBusinessIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Business-ID}', params, params2, keyArgs] as const
}

export function getVersionBusinessIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDQueryKey>
  >({
    queryKey: getVersionBusinessIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionBusinessID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionBusinessIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionBusinessIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVersionBusinessIDPreverifiedNumbersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/preverified_numbers',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionBusinessIDPreverifiedNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDPreverifiedNumbersQueryKey>
  >({
    queryKey: getVersionBusinessIDPreverifiedNumbersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).preverified_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionBusinessIDPreverifiedNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionBusinessIDPreverifiedNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionBusinessIDPreverifiedNumbersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/client_whatsapp_business_accounts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionBusinessIDClientWhatsappBusinessAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey>
  >({
    queryKey: getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).client_whatsapp_business_accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionBusinessIDClientWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionBusinessIDClientWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionBusinessIDOnboardPartnersToMmLiteMutationKey() {
  return ['{Version}', '/{Version}/{Business-ID}/onboard_partners_to_mm_lite', 'POST'] as const
}

export function getPostVersionBusinessIDOnboardPartnersToMmLiteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionBusinessIDOnboardPartnersToMmLiteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).onboard_partners_to_mm_lite.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionBusinessIDOnboardPartnersToMmLite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']
            >[1]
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
    const mutationDefaults = getPostVersionBusinessIDOnboardPartnersToMmLiteMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/owned_whatsapp_business_accounts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey>
  >({
    queryKey: getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).owned_whatsapp_business_accounts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionBusinessIDOwnedWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionBusinessIDSharePreverifiedNumbersMutationKey() {
  return ['{Version}', '/{Version}/{Business-ID}/share_preverified_numbers', 'POST'] as const
}

export function getPostVersionBusinessIDSharePreverifiedNumbersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionBusinessIDSharePreverifiedNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).share_preverified_numbers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionBusinessIDSharePreverifiedNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']
            >[1]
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
    const mutationDefaults = getPostVersionBusinessIDSharePreverifiedNumbersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDBlockUsersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/block_users', params, params2] as const
}

export function getVersionPhoneNumberIDBlockUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDBlockUsersQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDBlockUsersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).block_users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDBlockUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDBlockUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDBlockUsersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDBlockUsersMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/block_users', 'POST'] as const
}

export function getPostVersionPhoneNumberIDBlockUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDBlockUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).block_users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDBlockUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDBlockUsersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionPhoneNumberIDBlockUsersMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/block_users', 'DELETE'] as const
}

export function getDeleteVersionPhoneNumberIDBlockUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionPhoneNumberIDBlockUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).block_users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionPhoneNumberIDBlockUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['delete']>[1]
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
    const mutationDefaults = getDeleteVersionPhoneNumberIDBlockUsersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDCallPermissionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/call_permissions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDCallPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDCallPermissionsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDCallPermissionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).call_permissions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDCallPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDCallPermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDCallPermissionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDCallsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/calls', 'POST'] as const
}

export function getPostVersionPhoneNumberIDCallsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['calls']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['calls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDCallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).calls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDCalls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['calls']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['calls']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDCallsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDGroupsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Phone-Number-ID}/groups', params, params2, keyArgs] as const
}

export function getVersionPhoneNumberIDGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDGroupsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDGroupsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDGroupsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDGroupsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/groups', 'POST'] as const
}

export function getPostVersionPhoneNumberIDGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['groups']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['groups']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDGroupsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDMarketingMessagesMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/marketing_messages', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMarketingMessagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMarketingMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).marketing_messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDMarketingMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['marketing_messages']['post']
            >[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDMarketingMessagesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDMediaMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/media', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['media']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['media']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['media']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['media']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDMediaMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDMessagesMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/messages', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['messages']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['messages']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['messages']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDMessagesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDMessageQrdlsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_qrdls',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageQrdlsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDMessageQrdlsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).message_qrdls.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDMessageQrdls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDMessageQrdlsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDMessageQrdlsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/message_qrdls', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMessageQrdlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMessageQrdlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).message_qrdls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDMessageQrdls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDMessageQrdlsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_qrdls/{QR-Code-ID}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)
        .message_qrdls(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDMessageQrdlsQRCodeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/message_qrdls/{QR-Code-ID}', 'DELETE'] as const
}

export function getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2)
        .message_qrdls(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionPhoneNumberIDMessageQrdlsQRCodeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']
            >[1]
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
    const mutationDefaults = getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDMessagesEncryptedMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/messages_encrypted', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMessagesEncryptedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMessagesEncryptedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).messages_encrypted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDMessagesEncrypted<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']
            >[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDMessagesEncryptedMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDOfficialBusinessAccountQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/official_business_account',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDOfficialBusinessAccountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDOfficialBusinessAccountQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDOfficialBusinessAccountQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).official_business_account.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDOfficialBusinessAccount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDOfficialBusinessAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['official_business_account']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDOfficialBusinessAccountQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDOfficialBusinessAccountMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/official_business_account', 'POST'] as const
}

export function getPostVersionPhoneNumberIDOfficialBusinessAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['official_business_account']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['official_business_account']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDOfficialBusinessAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).official_business_account.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDOfficialBusinessAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['official_business_account']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['official_business_account']['post']
            >[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDOfficialBusinessAccountMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Phone-Number-ID}', params, params2, keyArgs] as const
}

export function getVersionPhoneNumberIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDDeregisterMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/deregister', 'POST'] as const
}

export function getPostVersionPhoneNumberIDDeregisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['deregister']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['deregister']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDDeregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).deregister.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDDeregister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['deregister']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['deregister']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDDeregisterMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDMessageHistoryQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDMessageHistoryQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDMessageHistoryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).message_history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDMessageHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDMessageHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDMessageHistoryQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDRegisterMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/register', 'POST'] as const
}

export function getPostVersionPhoneNumberIDRegisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['register']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['register']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['register']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['register']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDRegisterMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDRequestCodeMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/request_code', 'POST'] as const
}

export function getPostVersionPhoneNumberIDRequestCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDRequestCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).request_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDRequestCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDRequestCodeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDSettingsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Phone-Number-ID}/settings', params, params2, keyArgs] as const
}

export function getVersionPhoneNumberIDSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDSettingsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDSettingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDSettingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDSettingsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/settings', 'POST'] as const
}

export function getPostVersionPhoneNumberIDSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['settings']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['settings']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDSettingsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDVerifyCodeMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/verify_code', 'POST'] as const
}

export function getPostVersionPhoneNumberIDVerifyCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDVerifyCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).verify_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDVerifyCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDVerifyCodeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_business_encryption',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_encryption.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDWhatsappBusinessEncryption<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/whatsapp_business_encryption', 'POST'] as const
}

export function getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_encryption.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDWhatsappBusinessEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']
            >[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_business_profile',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDWhatsappBusinessProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_profile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDWhatsappBusinessProfile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDWhatsappBusinessProfileQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/whatsapp_business_profile', 'POST'] as const
}

export function getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).whatsapp_business_profile.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDWhatsappBusinessProfile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']
            >[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_commerce_settings',
    params,
    params2,
  ] as const
}

export function getVersionPhoneNumberIDWhatsappCommerceSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).whatsapp_commerce_settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDWhatsappCommerceSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVersionPhoneNumberIDWhatsappCommerceSettingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/whatsapp_commerce_settings', 'POST'] as const
}

export function getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).whatsapp_commerce_settings.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDWhatsappCommerceSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']
            >[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPhoneNumberIDBusinessComplianceInfoQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/business_compliance_info',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDBusinessComplianceInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPhoneNumberIDBusinessComplianceInfoQueryKey>
  >({
    queryKey: getVersionPhoneNumberIDBusinessComplianceInfoQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).business_compliance_info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPhoneNumberIDBusinessComplianceInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPhoneNumberIDBusinessComplianceInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPhoneNumberIDBusinessComplianceInfoQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDBusinessComplianceInfoMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/business_compliance_info', 'POST'] as const
}

export function getPostVersionPhoneNumberIDBusinessComplianceInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDBusinessComplianceInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).business_compliance_info.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDBusinessComplianceInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']
            >[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDBusinessComplianceInfoMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionGroupIdInviteLinkMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/invite_link', 'POST'] as const
}

export function getPostVersionGroupIdInviteLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionGroupIdInviteLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).invite_link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionGroupIdInviteLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['post']>[1]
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
    const mutationDefaults = getPostVersionGroupIdInviteLinkMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionGroupIdInviteLinkMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/invite_link', 'DELETE'] as const
}

export function getDeleteVersionGroupIdInviteLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionGroupIdInviteLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).invite_link.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionGroupIdInviteLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>[1]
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
    const mutationDefaults = getDeleteVersionGroupIdInviteLinkMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionGroupIdJoinRequestsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{group_id}/join_requests', params, params2] as const
}

export function getVersionGroupIdJoinRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionGroupIdJoinRequestsQueryKey>
  >({
    queryKey: getVersionGroupIdJoinRequestsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).join_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionGroupIdJoinRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionGroupIdJoinRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionGroupIdJoinRequestsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionGroupIdJoinRequestsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/join_requests', 'POST'] as const
}

export function getPostVersionGroupIdJoinRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionGroupIdJoinRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).join_requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionGroupIdJoinRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['post']>[1]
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
    const mutationDefaults = getPostVersionGroupIdJoinRequestsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionGroupIdJoinRequestsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/join_requests', 'DELETE'] as const
}

export function getDeleteVersionGroupIdJoinRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionGroupIdJoinRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).join_requests.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionGroupIdJoinRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>[1]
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
    const mutationDefaults = getDeleteVersionGroupIdJoinRequestsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionGroupIdParticipantsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/participants', 'POST'] as const
}

export function getPostVersionGroupIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['participants']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['participants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionGroupIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).participants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionGroupIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['participants']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['participants']['post']>[1]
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
    const mutationDefaults = getPostVersionGroupIdParticipantsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionGroupIdParticipantsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/participants', 'DELETE'] as const
}

export function getDeleteVersionGroupIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['participants']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['participants']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionGroupIdParticipantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).participants.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionGroupIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['participants']['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['participants']['delete']>[1]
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
    const mutationDefaults = getDeleteVersionGroupIdParticipantsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionGroupIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{group_id}', params, params2, keyArgs] as const
}

export function getVersionGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionGroupIdQueryKey>
  >({
    queryKey: getVersionGroupIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionGroupIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionGroupIdMutationKey() {
  return ['{Version}', '/{Version}/{group_id}', 'POST'] as const
}

export function getPostVersionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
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
    const mutationDefaults = getPostVersionGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionGroupIdMutationKey() {
  return ['{Version}', '/{Version}/{group_id}', 'DELETE'] as const
}

export function getDeleteVersionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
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
    const mutationDefaults = getDeleteVersionGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionMediaIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Media-ID}', params, params2, keyArgs] as const
}

export function getVersionMediaIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionMediaIDQueryKey>
  >({
    queryKey: getVersionMediaIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionMediaID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionMediaIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionMediaIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVersionMediaIDMutationKey() {
  return ['{Version}', '/{Version}/{Media-ID}', 'DELETE'] as const
}

export function getDeleteVersionMediaIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionMediaIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionMediaID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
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
    const mutationDefaults = getDeleteVersionMediaIDMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionMediaURLQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{Media-URL}', params, params2] as const
}

export function getVersionMediaURLQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionMediaURLQueryKey>
  >({
    queryKey: getVersionMediaURLQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionMediaURL<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionMediaURLQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVersionMediaURLQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVersionMessageHistoryIDEventsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Message-History-ID}/events', params, params2, keyArgs] as const
}

export function getVersionMessageHistoryIDEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionMessageHistoryIDEventsQueryKey>
  >({
    queryKey: getVersionMessageHistoryIDEventsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionMessageHistoryIDEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionMessageHistoryIDEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionMessageHistoryIDEventsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVersionMigrationIntentIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Migration-Intent-ID}', params, params2, keyArgs] as const
}

export function getVersionMigrationIntentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionMigrationIntentIDQueryKey>
  >({
    queryKey: getVersionMigrationIntentIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionMigrationIntentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionMigrationIntentIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionMigrationIntentIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVersionPreVerifiedPhoneNumberIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Pre-Verified-Phone-Number-ID}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPreVerifiedPhoneNumberIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPreVerifiedPhoneNumberIDQueryKey>
  >({
    queryKey: getVersionPreVerifiedPhoneNumberIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPreVerifiedPhoneNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPreVerifiedPhoneNumberIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPreVerifiedPhoneNumberIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteVersionPreVerifiedPhoneNumberIDMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}', 'DELETE'] as const
}

export function getDeleteVersionPreVerifiedPhoneNumberIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionPreVerifiedPhoneNumberIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionPreVerifiedPhoneNumberID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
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
    const mutationDefaults = getDeleteVersionPreVerifiedPhoneNumberIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionPreVerifiedPhoneNumberIDPartnersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Pre-Verified-Phone-Number-ID}/partners',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionPreVerifiedPhoneNumberIDPartnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionPreVerifiedPhoneNumberIDPartnersQueryKey>
  >({
    queryKey: getVersionPreVerifiedPhoneNumberIDPartnersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).partners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionPreVerifiedPhoneNumberIDPartners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionPreVerifiedPhoneNumberIDPartnersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionPreVerifiedPhoneNumberIDPartnersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}/request_code', 'POST'] as const
}

export function getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).request_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPreVerifiedPhoneNumberIDRequestCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['request_code']['post']>[1]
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
    const mutationDefaults = getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}/verify_code', 'POST'] as const
}

export function getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).verify_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPreVerifiedPhoneNumberIDVerifyCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['verify_code']['post']>[1]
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
    const mutationDefaults = getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionSolutionIDAccessTokenQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Solution-ID}/access_token', params, params2, keyArgs] as const
}

export function getVersionSolutionIDAccessTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionSolutionIDAccessTokenQueryKey>
  >({
    queryKey: getVersionSolutionIDAccessTokenQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).access_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionSolutionIDAccessToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionSolutionIDAccessTokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionSolutionIDAccessTokenQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionSolutionIDAcceptDeactivationRequestMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/accept_deactivation_request', 'POST'] as const
}

export function getPostVersionSolutionIDAcceptDeactivationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDAcceptDeactivationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).accept_deactivation_request.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionSolutionIDAcceptDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']
            >[1]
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
    const mutationDefaults = getPostVersionSolutionIDAcceptDeactivationRequestMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionSolutionIDAcceptMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/accept', 'POST'] as const
}

export function getPostVersionSolutionIDAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['accept']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionSolutionIDAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['accept']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['accept']['post']>[1]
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
    const mutationDefaults = getPostVersionSolutionIDAcceptMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionSolutionIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Solution-ID}', params, params2, keyArgs] as const
}

export function getVersionSolutionIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionSolutionIDQueryKey>
  >({
    queryKey: getVersionSolutionIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionSolutionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionSolutionIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionSolutionIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionSolutionIDRejectDeactivationRequestMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/reject_deactivation_request', 'POST'] as const
}

export function getPostVersionSolutionIDRejectDeactivationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDRejectDeactivationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).reject_deactivation_request.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionSolutionIDRejectDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']
            >[1]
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
    const mutationDefaults = getPostVersionSolutionIDRejectDeactivationRequestMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionSolutionIDRejectMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/reject', 'POST'] as const
}

export function getPostVersionSolutionIDRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['reject']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionSolutionIDReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['reject']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['reject']['post']>[1]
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
    const mutationDefaults = getPostVersionSolutionIDRejectMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionSolutionIDSendDeactivationRequestMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/send_deactivation_request', 'POST'] as const
}

export function getPostVersionSolutionIDSendDeactivationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionSolutionIDSendDeactivationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).send_deactivation_request.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionSolutionIDSendDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']
            >[1]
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
    const mutationDefaults = getPostVersionSolutionIDSendDeactivationRequestMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{User-ID}/assigned_whatsapp_business_accounts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionUserIDAssignedWhatsappBusinessAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey>
  >({
    queryKey: getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).assigned_whatsapp_business_accounts.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function createVersionUserIDAssignedWhatsappBusinessAccounts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionUserIDAssignedWhatsappBusinessAccountsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVersionWhatsAppAccountNumberIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WhatsApp-Account-Number-ID}', params, params2, keyArgs] as const
}

export function getVersionWhatsAppAccountNumberIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWhatsAppAccountNumberIDQueryKey>
  >({
    queryKey: getVersionWhatsAppAccountNumberIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWhatsAppAccountNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWhatsAppAccountNumberIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWhatsAppAccountNumberIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionWhatsAppBusinessAccountIDAssignedUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey>
  >({
    queryKey: getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).assigned_users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWhatsAppBusinessAccountIDAssignedUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWhatsAppBusinessAccountIDAssignedUsersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey() {
  return ['{Version}', '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users', 'POST'] as const
}

export function getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).assigned_users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWhatsAppBusinessAccountIDAssignedUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>[1]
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
    const mutationDefaults = getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey() {
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users',
    'DELETE',
  ] as const
}

export function getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).assigned_users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionWhatsAppBusinessAccountIDAssignedUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['assigned_users']['delete']
            >[1]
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
    const mutationDefaults = getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionPhoneNumberIDConversationalAutomationMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/conversational_automation', 'POST'] as const
}

export function getPostVersionPhoneNumberIDConversationalAutomationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['conversational_automation']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['conversational_automation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionPhoneNumberIDConversationalAutomationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).conversational_automation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionPhoneNumberIDConversationalAutomation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['conversational_automation']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['conversational_automation']['post']
            >[1]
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
    const mutationDefaults = getPostVersionPhoneNumberIDConversationalAutomationMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionBusinessIDExtendedcreditsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{Business-ID}/extendedcredits', params, params2] as const
}

export function getVersionBusinessIDExtendedcreditsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionBusinessIDExtendedcreditsQueryKey>
  >({
    queryKey: getVersionBusinessIDExtendedcreditsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).extendedcredits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionBusinessIDExtendedcredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionBusinessIDExtendedcreditsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVersionBusinessIDExtendedcreditsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVersionWABAIDFlowsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{WABA-ID}/flows', params, params2] as const
}

export function getVersionWABAIDFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDFlowsQueryKey>
  >({
    queryKey: getVersionWABAIDFlowsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAIDFlows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDFlowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVersionWABAIDFlowsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWABAIDFlowsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/flows', 'POST'] as const
}

export function getPostVersionWABAIDFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['flows']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['flows']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['post']>[1]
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
    const mutationDefaults = getPostVersionWABAIDFlowsMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionWABAIDMigrateFlowsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/migrate_flows', 'POST'] as const
}

export function getPostVersionWABAIDMigrateFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDMigrateFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).migrate_flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDMigrateFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>[1]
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
    const mutationDefaults = getPostVersionWABAIDMigrateFlowsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionFlowIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Flow-ID}', params, params2, keyArgs] as const
}

export function getVersionFlowIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionFlowIDQueryKey>
  >({
    queryKey: getVersionFlowIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionFlowID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionFlowIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionFlowIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionFlowIDMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}', 'POST'] as const
}

export function getPostVersionFlowIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionFlowIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionFlowID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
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
    const mutationDefaults = getPostVersionFlowIDMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionFlowIDMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}', 'DELETE'] as const
}

export function getDeleteVersionFlowIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionFlowIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionFlowID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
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
    const mutationDefaults = getDeleteVersionFlowIDMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionFlowIDAssetsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{Flow-ID}/assets', params, params2] as const
}

export function getVersionFlowIDAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionFlowIDAssetsQueryKey>
  >({
    queryKey: getVersionFlowIDAssetsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionFlowIDAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionFlowIDAssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVersionFlowIDAssetsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionFlowIDAssetsMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/assets', 'POST'] as const
}

export function getPostVersionFlowIDAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['assets']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionFlowIDAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionFlowIDAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['assets']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['post']>[1]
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
    const mutationDefaults = getPostVersionFlowIDAssetsMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionFlowIDPublishMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/publish', 'POST'] as const
}

export function getPostVersionFlowIDPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['publish']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionFlowIDPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionFlowIDPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['publish']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['publish']['post']>[1]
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
    const mutationDefaults = getPostVersionFlowIDPublishMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionFlowIDDeprecateMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/deprecate', 'POST'] as const
}

export function getPostVersionFlowIDDeprecateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['deprecate']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['deprecate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionFlowIDDeprecateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).deprecate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionFlowIDDeprecate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['deprecate']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['deprecate']['post']>[1]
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
    const mutationDefaults = getPostVersionFlowIDDeprecateMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionWABAIDInProgressOnbehalfRequestQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/in_progress_onbehalf_request',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionWABAIDInProgressOnbehalfRequestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDInProgressOnbehalfRequestQueryKey>
  >({
    queryKey: getVersionWABAIDInProgressOnbehalfRequestQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).in_progress_onbehalf_request.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAIDInProgressOnbehalfRequest<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDInProgressOnbehalfRequestQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABAIDInProgressOnbehalfRequestQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVersionOBOMobilityIntentIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{OBO-Mobility-Intent-ID}', params, params2, keyArgs] as const
}

export function getVersionOBOMobilityIntentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionOBOMobilityIntentIDQueryKey>
  >({
    queryKey: getVersionOBOMobilityIntentIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionOBOMobilityIntentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionOBOMobilityIntentIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionOBOMobilityIntentIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWABAIDOboMobilityIntentMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/obo_mobility_intent', 'POST'] as const
}

export function getPostVersionWABAIDOboMobilityIntentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDOboMobilityIntentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).obo_mobility_intent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDOboMobilityIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']
            >[1]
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
    const mutationDefaults = getPostVersionWABAIDOboMobilityIntentMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionWABAIDPhoneNumbersQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/phone_numbers', params, params2, keyArgs] as const
}

export function getVersionWABAIDPhoneNumbersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDPhoneNumbersQueryKey>
  >({
    queryKey: getVersionWABAIDPhoneNumbersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).phone_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAIDPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDPhoneNumbersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABAIDPhoneNumbersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWABAIDPhoneNumbersMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/phone_numbers', 'POST'] as const
}

export function getPostVersionWABAIDPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDPhoneNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>[1]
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
    const mutationDefaults = getPostVersionWABAIDPhoneNumbersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionWABAIDSchedulesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/schedules', params, params2, keyArgs] as const
}

export function getVersionWABAIDSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDSchedulesQueryKey>
  >({
    queryKey: getVersionWABAIDSchedulesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAIDSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABAIDSchedulesQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWABAIDSchedulesMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/schedules', 'POST'] as const
}

export function getPostVersionWABAIDSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['post']>[1]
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
    const mutationDefaults = getPostVersionWABAIDSchedulesMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionWABAIDSetOboMobilityIntentMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/set_obo_mobility_intent', 'POST'] as const
}

export function getPostVersionWABAIDSetOboMobilityIntentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDSetOboMobilityIntentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).set_obo_mobility_intent.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDSetOboMobilityIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']
            >[1]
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
    const mutationDefaults = getPostVersionWABAIDSetOboMobilityIntentMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVersionWABAIDSetSolutionMigrationIntentMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/set_solution_migration_intent', 'POST'] as const
}

export function getPostVersionWABAIDSetSolutionMigrationIntentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDSetSolutionMigrationIntentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).set_solution_migration_intent.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDSetSolutionMigrationIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']
            >[1]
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
    const mutationDefaults = getPostVersionWABAIDSetSolutionMigrationIntentMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionWABAIDSolutionsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/solutions', params, params2, keyArgs] as const
}

export function getVersionWABAIDSolutionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDSolutionsQueryKey>
  >({
    queryKey: getVersionWABAIDSolutionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).solutions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAIDSolutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDSolutionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABAIDSolutionsQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVersionWABAIDSubscribedAppsQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/subscribed_apps', params, params2, keyArgs] as const
}

export function getVersionWABAIDSubscribedAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDSubscribedAppsQueryKey>
  >({
    queryKey: getVersionWABAIDSubscribedAppsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).subscribed_apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAIDSubscribedApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDSubscribedAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABAIDSubscribedAppsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWABAIDSubscribedAppsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/subscribed_apps', 'POST'] as const
}

export function getPostVersionWABAIDSubscribedAppsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDSubscribedAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).subscribed_apps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDSubscribedApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>[1]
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
    const mutationDefaults = getPostVersionWABAIDSubscribedAppsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionWABAIDSubscribedAppsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/subscribed_apps', 'DELETE'] as const
}

export function getDeleteVersionWABAIDSubscribedAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionWABAIDSubscribedAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).subscribed_apps.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionWABAIDSubscribedApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']
            >[1]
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
    const mutationDefaults = getDeleteVersionWABAIDSubscribedAppsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionTEMPLATEIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{Version}', '/{Version}/{TEMPLATE_ID}', params, params2] as const
}

export function getVersionTEMPLATEIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionTEMPLATEIDQueryKey>
  >({
    queryKey: getVersionTEMPLATEIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionTEMPLATEID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionTEMPLATEIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVersionTEMPLATEIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionTEMPLATEIDMutationKey() {
  return ['{Version}', '/{Version}/{TEMPLATE_ID}', 'POST'] as const
}

export function getPostVersionTEMPLATEIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionTEMPLATEIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionTEMPLATEID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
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
    const mutationDefaults = getPostVersionTEMPLATEIDMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionWABAIDMessageTemplatesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/message_templates', params, params2, keyArgs] as const
}

export function getVersionWABAIDMessageTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDMessageTemplatesQueryKey>
  >({
    queryKey: getVersionWABAIDMessageTemplatesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).message_templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAIDMessageTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDMessageTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABAIDMessageTemplatesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWABAIDMessageTemplatesMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/message_templates', 'POST'] as const
}

export function getPostVersionWABAIDMessageTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDMessageTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).message_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAIDMessageTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>>['message_templates']['post']
            >[1]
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
    const mutationDefaults = getPostVersionWABAIDMessageTemplatesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteVersionWABAIDMessageTemplatesMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/message_templates', 'DELETE'] as const
}

export function getDeleteVersionWABAIDMessageTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVersionWABAIDMessageTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).message_templates.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVersionWABAIDMessageTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client>>['message_templates']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client>>['message_templates']['delete']
            >[1]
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
    const mutationDefaults = getDeleteVersionWABAIDMessageTemplatesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionWABAIDActivitiesQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}/activities', params, params2, keyArgs] as const
}

export function getVersionWABAIDActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDActivitiesQueryKey>
  >({
    queryKey: getVersionWABAIDActivitiesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAIDActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABAIDActivitiesQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVersionWABAIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}', params, params2, keyArgs] as const
}

export function getVersionWABAIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABAIDQueryKey>
  >({
    queryKey: getVersionWABAIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABAID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABAIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABAIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWABAIDMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}', 'POST'] as const
}

export function getPostVersionWABAIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWABAIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWABAID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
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
    const mutationDefaults = getPostVersionWABAIDMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVersionWABABotIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-Bot-ID}', params, params2, keyArgs] as const
}

export function getVersionWABABotIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWABABotIDQueryKey>
  >({
    queryKey: getVersionWABABotIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWABABotID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWABABotIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWABABotIDQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVersionWhatsAppBusinessProfileIDQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Business-Profile-ID}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getVersionWhatsAppBusinessProfileIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionWhatsAppBusinessProfileIDQueryKey>
  >({
    queryKey: getVersionWhatsAppBusinessProfileIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVersionWhatsAppBusinessProfileID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVersionWhatsAppBusinessProfileIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVersionWhatsAppBusinessProfileIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostVersionWhatsAppBusinessProfileIDMutationKey() {
  return ['{Version}', '/{Version}/{WhatsApp-Business-Profile-ID}', 'POST'] as const
}

export function getPostVersionWhatsAppBusinessProfileIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionWhatsAppBusinessProfileIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVersionWhatsAppBusinessProfileID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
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
    const mutationDefaults = getPostVersionWhatsAppBusinessProfileIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWhatsappWebhooksMutationKey() {
  return ['whatsapp', '/whatsapp/webhooks', 'POST'] as const
}

export function getPostWhatsappWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.whatsapp.webhooks.post>[0]
      options?: Parameters<typeof client.whatsapp.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWhatsappWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.whatsapp.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWhatsappWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.whatsapp.webhooks.post>[0]
            options?: Parameters<typeof client.whatsapp.webhooks.post>[1]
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
    const mutationDefaults = getPostWhatsappWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
