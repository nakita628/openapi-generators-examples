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

export function getWhatsappKey() {
  return ['whatsapp'] as const
}

export function getVersionKey() {
  return ['{Version}'] as const
}

export function getVersionApplicationIDConnectedClientBusinessesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Application-ID}/connected_client_businesses',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionApplicationIDConnectedClientBusinessesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVersionApplicationIDConnectedClientBusinessesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).connected_client_businesses.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionApplicationIDConnectedClientBusinesses<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionApplicationIDConnectedClientBusinessesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['connected_client_businesses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionApplicationIDConnectedClientBusinessesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).connected_client_businesses.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).whatsapp_business_solution.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionApplicationIDWhatsappBusinessSolution<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_solution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionApplicationIDWhatsappBusinessSolutionMutationOptions<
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

export function getVersionApplicationIDWhatsappBusinessSolutionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Application-ID}/whatsapp_business_solutions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionApplicationIDWhatsappBusinessSolutionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVersionApplicationIDWhatsappBusinessSolutionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).whatsapp_business_solutions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionApplicationIDWhatsappBusinessSolutions<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionApplicationIDWhatsappBusinessSolutionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_solutions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionApplicationIDWhatsappBusinessSolutionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).whatsapp_business_solutions.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).add_phone_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionBusinessIDAddPhoneNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['add_phone_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionBusinessIDAddPhoneNumbersMutationOptions<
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

export function getVersionBusinessIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionBusinessIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionBusinessIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionBusinessID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionBusinessIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionBusinessIDQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getVersionBusinessIDPreverifiedNumbersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/preverified_numbers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionBusinessIDPreverifiedNumbersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionBusinessIDPreverifiedNumbersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).preverified_numbers.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionBusinessIDPreverifiedNumbers<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionBusinessIDPreverifiedNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['preverified_numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionBusinessIDPreverifiedNumbersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).preverified_numbers.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/client_whatsapp_business_accounts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionBusinessIDClientWhatsappBusinessAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).client_whatsapp_business_accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionBusinessIDClientWhatsappBusinessAccounts<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['client_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionBusinessIDClientWhatsappBusinessAccountsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).client_whatsapp_business_accounts.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).onboard_partners_to_mm_lite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionBusinessIDOnboardPartnersToMmLite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['onboard_partners_to_mm_lite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionBusinessIDOnboardPartnersToMmLiteMutationOptions<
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

export function getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Business-ID}/owned_whatsapp_business_accounts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).owned_whatsapp_business_accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionBusinessIDOwnedWhatsappBusinessAccounts<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['owned_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionBusinessIDOwnedWhatsappBusinessAccountsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).owned_whatsapp_business_accounts.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).share_preverified_numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionBusinessIDSharePreverifiedNumbers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['share_preverified_numbers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionBusinessIDSharePreverifiedNumbersMutationOptions<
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

export function getVersionPhoneNumberIDBlockUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/block_users',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVersionPhoneNumberIDBlockUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionPhoneNumberIDBlockUsersQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).block_users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDBlockUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDBlockUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['block_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionPhoneNumberIDBlockUsersQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).block_users.get({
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

export function getPostVersionPhoneNumberIDBlockUsersMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/block_users', 'POST'] as const
}

export function getPostVersionPhoneNumberIDBlockUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).block_users.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDBlockUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDBlockUsersMutationOptions<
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

export function getDeleteVersionPhoneNumberIDBlockUsersMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/block_users', 'DELETE'] as const
}

export function getDeleteVersionPhoneNumberIDBlockUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).block_users.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionPhoneNumberIDBlockUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['block_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionPhoneNumberIDBlockUsersMutationOptions<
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

export function getVersionPhoneNumberIDCallPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/call_permissions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDCallPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPhoneNumberIDCallPermissionsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).call_permissions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDCallPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDCallPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['call_permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDCallPermissionsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).call_permissions.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).calls.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDCalls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['calls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDCallsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionPhoneNumberIDGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/groups',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionPhoneNumberIDGroupsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDGroupsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).groups.get({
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

export function getPostVersionPhoneNumberIDGroupsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/groups', 'POST'] as const
}

export function getPostVersionPhoneNumberIDGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).groups.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDGroupsMutationOptions<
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).marketing_messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMarketingMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['marketing_messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMarketingMessagesMutationOptions<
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

export function getPostVersionPhoneNumberIDMediaMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/media', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMediaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).media.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMedia<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['media']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMediaMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionPhoneNumberIDMessagesMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/messages', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).messages.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMessagesMutationOptions<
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

export function getVersionPhoneNumberIDMessageQrdlsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_qrdls',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageQrdlsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionPhoneNumberIDMessageQrdlsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).message_qrdls.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDMessageQrdls<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDMessageQrdlsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).message_qrdls.get({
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

export function getPostVersionPhoneNumberIDMessageQrdlsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/message_qrdls', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMessageQrdlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).message_qrdls.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMessageQrdls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMessageQrdlsMutationOptions<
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

export function getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0]>,
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_qrdls/{QR-Code-ID}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0]>,
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))
        .message_qrdls(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDMessageQrdlsQRCodeID<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDMessageQrdlsQRCodeIDQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))
          .message_qrdls(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0]>,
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
      const { data, error } = await client(toValue(params))(toValue(params2))
        .message_qrdls(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionPhoneNumberIDMessageQrdlsQRCodeID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>['message_qrdls']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>['message_qrdls']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionPhoneNumberIDMessageQrdlsQRCodeIDMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).messages_encrypted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDMessagesEncrypted<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['messages_encrypted']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMessagesEncryptedMutationOptions<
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

export function getVersionPhoneNumberIDOfficialBusinessAccountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/official_business_account',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDOfficialBusinessAccountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPhoneNumberIDOfficialBusinessAccountQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).official_business_account.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDOfficialBusinessAccount<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDOfficialBusinessAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['official_business_account']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDOfficialBusinessAccountQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).official_business_account.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).official_business_account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDOfficialBusinessAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['official_business_account']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDOfficialBusinessAccountMutationOptions<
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

export function getVersionPhoneNumberIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionPhoneNumberIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionPhoneNumberIDQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getPostVersionPhoneNumberIDMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}', 'POST'] as const
}

export function getPostVersionPhoneNumberIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionPhoneNumberIDDeregisterMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/deregister', 'POST'] as const
}

export function getPostVersionPhoneNumberIDDeregisterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).deregister.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDDeregister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deregister']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDDeregisterMutationOptions<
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

export function getVersionPhoneNumberIDMessageHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/message_history',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDMessageHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPhoneNumberIDMessageHistoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).message_history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDMessageHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_history']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDMessageHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDMessageHistoryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).message_history.get(
          { ...clientOptions, fetch: { ...clientOptions.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).register.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDRegister<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['register']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDRegisterMutationOptions<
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

export function getPostVersionPhoneNumberIDRequestCodeMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/request_code', 'POST'] as const
}

export function getPostVersionPhoneNumberIDRequestCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).request_code.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDRequestCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDRequestCodeMutationOptions<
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

export function getVersionPhoneNumberIDSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/settings',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionPhoneNumberIDSettingsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDSettingsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).settings.get({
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

export function getPostVersionPhoneNumberIDSettingsMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/settings', 'POST'] as const
}

export function getPostVersionPhoneNumberIDSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).settings.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDSettingsMutationOptions<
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

export function getPostVersionPhoneNumberIDVerifyCodeMutationKey() {
  return ['{Version}', '/{Version}/{Phone-Number-ID}/verify_code', 'POST'] as const
}

export function getPostVersionPhoneNumberIDVerifyCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).verify_code.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDVerifyCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDVerifyCodeMutationOptions<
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

export function getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_business_encryption',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).whatsapp_business_encryption.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDWhatsappBusinessEncryption<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDWhatsappBusinessEncryptionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).whatsapp_business_encryption.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).whatsapp_business_encryption.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDWhatsappBusinessEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_encryption']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDWhatsappBusinessEncryptionMutationOptions<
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

export function getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_business_profile',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDWhatsappBusinessProfileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).whatsapp_business_profile.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDWhatsappBusinessProfile<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDWhatsappBusinessProfileQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).whatsapp_business_profile.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).whatsapp_business_profile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDWhatsappBusinessProfile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_business_profile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDWhatsappBusinessProfileMutationOptions<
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

export function getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/whatsapp_commerce_settings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVersionPhoneNumberIDWhatsappCommerceSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).whatsapp_commerce_settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDWhatsappCommerceSettings<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDWhatsappCommerceSettingsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).whatsapp_commerce_settings.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).whatsapp_commerce_settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDWhatsappCommerceSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['whatsapp_commerce_settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDWhatsappCommerceSettingsMutationOptions<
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

export function getVersionPhoneNumberIDBusinessComplianceInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Phone-Number-ID}/business_compliance_info',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPhoneNumberIDBusinessComplianceInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPhoneNumberIDBusinessComplianceInfoQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).business_compliance_info.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPhoneNumberIDBusinessComplianceInfo<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPhoneNumberIDBusinessComplianceInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['business_compliance_info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPhoneNumberIDBusinessComplianceInfoQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).business_compliance_info.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).business_compliance_info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDBusinessComplianceInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['business_compliance_info']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDBusinessComplianceInfoMutationOptions<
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

export function getPostVersionGroupIdInviteLinkMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/invite_link', 'POST'] as const
}

export function getPostVersionGroupIdInviteLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).invite_link.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionGroupIdInviteLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionGroupIdInviteLinkMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteVersionGroupIdInviteLinkMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/invite_link', 'DELETE'] as const
}

export function getDeleteVersionGroupIdInviteLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).invite_link.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionGroupIdInviteLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['invite_link']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionGroupIdInviteLinkMutationOptions<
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

export function getVersionGroupIdJoinRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return [
    '{Version}',
    '/{Version}/{group_id}/join_requests',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVersionGroupIdJoinRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionGroupIdJoinRequestsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).join_requests.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionGroupIdJoinRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionGroupIdJoinRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['join_requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionGroupIdJoinRequestsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).join_requests.get({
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

export function getPostVersionGroupIdJoinRequestsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/join_requests', 'POST'] as const
}

export function getPostVersionGroupIdJoinRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).join_requests.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionGroupIdJoinRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionGroupIdJoinRequestsMutationOptions<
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

export function getDeleteVersionGroupIdJoinRequestsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/join_requests', 'DELETE'] as const
}

export function getDeleteVersionGroupIdJoinRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).join_requests.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionGroupIdJoinRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['join_requests']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionGroupIdJoinRequestsMutationOptions<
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

export function getPostVersionGroupIdParticipantsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/participants', 'POST'] as const
}

export function getPostVersionGroupIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).participants.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionGroupIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionGroupIdParticipantsMutationOptions<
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

export function getDeleteVersionGroupIdParticipantsMutationKey() {
  return ['{Version}', '/{Version}/{group_id}/participants', 'DELETE'] as const
}

export function getDeleteVersionGroupIdParticipantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).participants.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionGroupIdParticipants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['participants']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionGroupIdParticipantsMutationOptions<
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

export function getVersionGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{group_id}', toValue(params), toValue(params2), keyArgs] as const
}

export function getVersionGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionGroupIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionGroupIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getPostVersionGroupIdMutationKey() {
  return ['{Version}', '/{Version}/{group_id}', 'POST'] as const
}

export function getPostVersionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionGroupIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteVersionGroupIdMutationKey() {
  return ['{Version}', '/{Version}/{group_id}', 'DELETE'] as const
}

export function getDeleteVersionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionGroupIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionMediaIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Media-ID}', toValue(params), toValue(params2), keyArgs] as const
}

export function getVersionMediaIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionMediaIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionMediaID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionMediaIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionMediaIDQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getDeleteVersionMediaIDMutationKey() {
  return ['{Version}', '/{Version}/{Media-ID}', 'DELETE'] as const
}

export function getDeleteVersionMediaIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionMediaID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionMediaIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionMediaURLQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return ['{Version}', '/{Version}/{Media-URL}', toValue(params), toValue(params2)] as const
}

export function getVersionMediaURLQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionMediaURLQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionMediaURL<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionMediaURLQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionMediaURLQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getVersionMessageHistoryIDEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Message-History-ID}/events',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionMessageHistoryIDEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionMessageHistoryIDEventsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).events.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionMessageHistoryIDEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionMessageHistoryIDEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionMessageHistoryIDEventsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).events.get({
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

export function getVersionMigrationIntentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Migration-Intent-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionMigrationIntentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionMigrationIntentIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionMigrationIntentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionMigrationIntentIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionMigrationIntentIDQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getVersionPreVerifiedPhoneNumberIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Pre-Verified-Phone-Number-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPreVerifiedPhoneNumberIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionPreVerifiedPhoneNumberIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPreVerifiedPhoneNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPreVerifiedPhoneNumberIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPreVerifiedPhoneNumberIDQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getDeleteVersionPreVerifiedPhoneNumberIDMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}', 'DELETE'] as const
}

export function getDeleteVersionPreVerifiedPhoneNumberIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionPreVerifiedPhoneNumberID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionPreVerifiedPhoneNumberIDMutationOptions<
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

export function getVersionPreVerifiedPhoneNumberIDPartnersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Pre-Verified-Phone-Number-ID}/partners',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionPreVerifiedPhoneNumberIDPartnersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionPreVerifiedPhoneNumberIDPartnersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).partners.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionPreVerifiedPhoneNumberIDPartners<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['partners']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionPreVerifiedPhoneNumberIDPartnersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['partners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionPreVerifiedPhoneNumberIDPartnersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).partners.get({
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

export function getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}/request_code', 'POST'] as const
}

export function getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).request_code.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPreVerifiedPhoneNumberIDRequestCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['request_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPreVerifiedPhoneNumberIDRequestCodeMutationOptions<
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

export function getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationKey() {
  return ['{Version}', '/{Version}/{Pre-Verified-Phone-Number-ID}/verify_code', 'POST'] as const
}

export function getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).verify_code.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPreVerifiedPhoneNumberIDVerifyCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['verify_code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPreVerifiedPhoneNumberIDVerifyCodeMutationOptions<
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

export function getVersionSolutionIDAccessTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Solution-ID}/access_token',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionSolutionIDAccessTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionSolutionIDAccessTokenQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).access_token.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionSolutionIDAccessToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['access_token']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionSolutionIDAccessTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['access_token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionSolutionIDAccessTokenQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).access_token.get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).accept_deactivation_request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDAcceptDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['accept_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionSolutionIDAcceptDeactivationRequestMutationOptions<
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

export function getPostVersionSolutionIDAcceptMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/accept', 'POST'] as const
}

export function getPostVersionSolutionIDAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).accept.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionSolutionIDAcceptMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionSolutionIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{Solution-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionSolutionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionSolutionIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionSolutionID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionSolutionIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionSolutionIDQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).reject_deactivation_request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDRejectDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['reject_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionSolutionIDRejectDeactivationRequestMutationOptions<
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

export function getPostVersionSolutionIDRejectMutationKey() {
  return ['{Version}', '/{Version}/{Solution-ID}/reject', 'POST'] as const
}

export function getPostVersionSolutionIDRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).reject.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionSolutionIDRejectMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).send_deactivation_request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionSolutionIDSendDeactivationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['send_deactivation_request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionSolutionIDSendDeactivationRequestMutationOptions<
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

export function getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{User-ID}/assigned_whatsapp_business_accounts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionUserIDAssignedWhatsappBusinessAccountsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).assigned_whatsapp_business_accounts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionUserIDAssignedWhatsappBusinessAccounts<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['assigned_whatsapp_business_accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionUserIDAssignedWhatsappBusinessAccountsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).assigned_whatsapp_business_accounts.get({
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

export function getVersionWhatsAppAccountNumberIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Account-Number-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWhatsAppAccountNumberIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWhatsAppAccountNumberIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWhatsAppAccountNumberID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWhatsAppAccountNumberIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionWhatsAppAccountNumberIDQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWhatsAppBusinessAccountIDAssignedUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).assigned_users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWhatsAppBusinessAccountIDAssignedUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['assigned_users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionWhatsAppBusinessAccountIDAssignedUsersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).assigned_users.get({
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

export function getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationKey() {
  return ['{Version}', '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users', 'POST'] as const
}

export function getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).assigned_users.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWhatsAppBusinessAccountIDAssignedUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).assigned_users.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionWhatsAppBusinessAccountIDAssignedUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assigned_users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionWhatsAppBusinessAccountIDAssignedUsersMutationOptions<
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).conversational_automation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionPhoneNumberIDConversationalAutomation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['conversational_automation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionPhoneNumberIDConversationalAutomationMutationOptions<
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

export function getVersionBusinessIDExtendedcreditsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return [
    '{Version}',
    '/{Version}/{Business-ID}/extendedcredits',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getVersionBusinessIDExtendedcreditsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionBusinessIDExtendedcreditsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).extendedcredits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionBusinessIDExtendedcredits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionBusinessIDExtendedcreditsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['extendedcredits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionBusinessIDExtendedcreditsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).extendedcredits.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVersionWABAIDFlowsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return ['{Version}', '/{Version}/{WABA-ID}/flows', toValue(params), toValue(params2)] as const
}

export function getVersionWABAIDFlowsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABAIDFlowsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).flows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAIDFlows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionWABAIDFlowsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).flows.get({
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

export function getPostVersionWABAIDFlowsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/flows', 'POST'] as const
}

export function getPostVersionWABAIDFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).flows.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDFlowsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionWABAIDMigrateFlowsMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/migrate_flows', 'POST'] as const
}

export function getPostVersionWABAIDMigrateFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).migrate_flows.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDMigrateFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['migrate_flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDMigrateFlowsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionFlowIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{Flow-ID}', toValue(params), toValue(params2), keyArgs] as const
}

export function getVersionFlowIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionFlowIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionFlowID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionFlowIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionFlowIDQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getPostVersionFlowIDMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}', 'POST'] as const
}

export function getPostVersionFlowIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionFlowID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionFlowIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteVersionFlowIDMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}', 'DELETE'] as const
}

export function getDeleteVersionFlowIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionFlowID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionFlowIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionFlowIDAssetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return ['{Version}', '/{Version}/{Flow-ID}/assets', toValue(params), toValue(params2)] as const
}

export function getVersionFlowIDAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionFlowIDAssetsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionFlowIDAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionFlowIDAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionFlowIDAssetsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).assets.get({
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

export function getPostVersionFlowIDAssetsMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/assets', 'POST'] as const
}

export function getPostVersionFlowIDAssetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).assets.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionFlowIDAssets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['assets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionFlowIDAssetsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionFlowIDPublishMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/publish', 'POST'] as const
}

export function getPostVersionFlowIDPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).publish.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionFlowIDPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionFlowIDPublishMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPostVersionFlowIDDeprecateMutationKey() {
  return ['{Version}', '/{Version}/{Flow-ID}/deprecate', 'POST'] as const
}

export function getPostVersionFlowIDDeprecateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).deprecate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionFlowIDDeprecate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['deprecate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionFlowIDDeprecateMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionWABAIDInProgressOnbehalfRequestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/in_progress_onbehalf_request',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWABAIDInProgressOnbehalfRequestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVersionWABAIDInProgressOnbehalfRequestQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).in_progress_onbehalf_request.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAIDInProgressOnbehalfRequest<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDInProgressOnbehalfRequestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client>>['in_progress_onbehalf_request']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionWABAIDInProgressOnbehalfRequestQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).in_progress_onbehalf_request.get({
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

export function getVersionOBOMobilityIntentIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{OBO-Mobility-Intent-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionOBOMobilityIntentIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionOBOMobilityIntentIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionOBOMobilityIntentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionOBOMobilityIntentIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionOBOMobilityIntentIDQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).obo_mobility_intent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDOboMobilityIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDOboMobilityIntentMutationOptions<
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

export function getVersionWABAIDPhoneNumbersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/phone_numbers',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWABAIDPhoneNumbersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABAIDPhoneNumbersQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).phone_numbers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAIDPhoneNumbers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDPhoneNumbersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['phone_numbers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionWABAIDPhoneNumbersQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).phone_numbers.get({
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

export function getPostVersionWABAIDPhoneNumbersMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/phone_numbers', 'POST'] as const
}

export function getPostVersionWABAIDPhoneNumbersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).phone_numbers.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDPhoneNumbers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['phone_numbers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDPhoneNumbersMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionWABAIDSchedulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/schedules',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWABAIDSchedulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABAIDSchedulesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).schedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAIDSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionWABAIDSchedulesQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).schedules.get({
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

export function getPostVersionWABAIDSchedulesMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}/schedules', 'POST'] as const
}

export function getPostVersionWABAIDSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).schedules.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['schedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDSchedulesMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).set_obo_mobility_intent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDSetOboMobilityIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_obo_mobility_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDSetOboMobilityIntentMutationOptions<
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).set_solution_migration_intent.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDSetSolutionMigrationIntent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['set_solution_migration_intent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDSetSolutionMigrationIntentMutationOptions<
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

export function getVersionWABAIDSolutionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/solutions',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWABAIDSolutionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABAIDSolutionsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).solutions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAIDSolutions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['solutions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDSolutionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['solutions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionWABAIDSolutionsQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).solutions.get({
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

export function getVersionWABAIDSubscribedAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/subscribed_apps',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWABAIDSubscribedAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABAIDSubscribedAppsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).subscribed_apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAIDSubscribedApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDSubscribedAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['subscribed_apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionWABAIDSubscribedAppsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).subscribed_apps.get(
          { ...clientOptions, fetch: { ...clientOptions.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).subscribed_apps.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDSubscribedApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDSubscribedAppsMutationOptions<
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).subscribed_apps.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionWABAIDSubscribedApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['subscribed_apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionWABAIDSubscribedAppsMutationOptions<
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

export function getVersionTEMPLATEIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return ['{Version}', '/{Version}/{TEMPLATE_ID}', toValue(params), toValue(params2)] as const
}

export function getVersionTEMPLATEIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionTEMPLATEIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionTEMPLATEID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionTEMPLATEIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionTEMPLATEIDQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getPostVersionTEMPLATEIDMutationKey() {
  return ['{Version}', '/{Version}/{TEMPLATE_ID}', 'POST'] as const
}

export function getPostVersionTEMPLATEIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionTEMPLATEID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionTEMPLATEIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionWABAIDMessageTemplatesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/message_templates',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWABAIDMessageTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABAIDMessageTemplatesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).message_templates.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAIDMessageTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDMessageTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['message_templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionWABAIDMessageTemplatesQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(
          toValue(params2),
        ).message_templates.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).message_templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAIDMessageTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDMessageTemplatesMutationOptions<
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
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(
        toValue(params2),
      ).message_templates.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVersionWABAIDMessageTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['message_templates']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVersionWABAIDMessageTemplatesMutationOptions<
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

export function getVersionWABAIDActivitiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-ID}/activities',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWABAIDActivitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABAIDActivitiesQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAIDActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['activities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionWABAIDActivitiesQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).activities.get({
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

export function getVersionWABAIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{Version}', '/{Version}/{WABA-ID}', toValue(params), toValue(params2), keyArgs] as const
}

export function getVersionWABAIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABAIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABAID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABAIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionWABAIDQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getPostVersionWABAIDMutationKey() {
  return ['{Version}', '/{Version}/{WABA-ID}', 'POST'] as const
}

export function getPostVersionWABAIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWABAID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWABAIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getVersionWABABotIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WABA-Bot-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWABABotIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWABABotIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWABABotID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWABABotIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVersionWABABotIDQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getVersionWhatsAppBusinessProfileIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '{Version}',
    '/{Version}/{WhatsApp-Business-Profile-ID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVersionWhatsAppBusinessProfileIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getVersionWhatsAppBusinessProfileIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersionWhatsAppBusinessProfileID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVersionWhatsAppBusinessProfileIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getVersionWhatsAppBusinessProfileIDQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getPostVersionWhatsAppBusinessProfileIDMutationKey() {
  return ['{Version}', '/{Version}/{WhatsApp-Business-Profile-ID}', 'POST'] as const
}

export function getPostVersionWhatsAppBusinessProfileIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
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
      const { data, error } = await client(toValue(params))(toValue(params2)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionWhatsAppBusinessProfileID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionWhatsAppBusinessProfileIDMutationOptions<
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

export function usePostWhatsappWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.whatsapp.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWhatsappWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
