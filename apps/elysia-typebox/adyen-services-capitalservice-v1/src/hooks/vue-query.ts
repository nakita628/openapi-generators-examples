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

export function getDynamicOffersKey() {
  return ['dynamicOffers'] as const
}

export function getGrantAccountsKey() {
  return ['grantAccounts'] as const
}

export function getGrantOffersKey() {
  return ['grantOffers'] as const
}

export function getGrantsKey() {
  return ['grants'] as const
}

export function getDynamicOffersQueryKey(options: Parameters<typeof client.dynamicOffers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dynamicOffers', '/dynamicOffers', keyArgs] as const
}

export function getDynamicOffersQueryOptions(
  options: Parameters<typeof client.dynamicOffers.get>[0],
) {
  return {
    queryKey: getDynamicOffersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dynamicOffers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDynamicOffers<
  TData = Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamicOffers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
          ReturnType<typeof getDynamicOffersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dynamicOffers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDynamicOffersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dynamicOffers.get({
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

export function getPostDynamicOffersIdCalculateMutationKey() {
  return ['dynamicOffers', '/dynamicOffers/{id}/calculate', 'POST'] as const
}

export function getPostDynamicOffersIdCalculateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dynamicOffers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dynamicOffers>['calculate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dynamicOffers>['calculate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDynamicOffersIdCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dynamicOffers(toValue(params))
        .calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDynamicOffersIdCalculate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dynamicOffers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.dynamicOffers>['calculate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.dynamicOffers>['calculate']['post']>[1]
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
  const mutationDefaults = getPostDynamicOffersIdCalculateMutationOptions<TError, TOnMutateResult>(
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

export function getPostDynamicOffersIdGrantOfferMutationKey() {
  return ['dynamicOffers', '/dynamicOffers/{id}/grantOffer', 'POST'] as const
}

export function getPostDynamicOffersIdGrantOfferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dynamicOffers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDynamicOffersIdGrantOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dynamicOffers(toValue(params))
        .grantOffer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDynamicOffersIdGrantOffer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dynamicOffers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>[1]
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
  const mutationDefaults = getPostDynamicOffersIdGrantOfferMutationOptions<TError, TOnMutateResult>(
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

export function getGrantAccountsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.grantAccounts>[0]>,
) {
  return ['grantAccounts', '/grantAccounts/{id}', toValue(params)] as const
}

export function getGrantAccountsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.grantAccounts>[0]>,
  options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getGrantAccountsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .grantAccounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGrantAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grantAccounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGrantAccountsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGrantAccountsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .grantAccounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGrantOffersQueryKey(options: Parameters<typeof client.grantOffers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grantOffers', '/grantOffers', keyArgs] as const
}

export function getGrantOffersQueryOptions(options: Parameters<typeof client.grantOffers.get>[0]) {
  return {
    queryKey: getGrantOffersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.grantOffers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGrantOffers<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
          ReturnType<typeof getGrantOffersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grantOffers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGrantOffersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.grantOffers.get({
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

export function getGrantOffersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.grantOffers>[0]>,
) {
  return ['grantOffers', '/grantOffers/{id}', toValue(params)] as const
}

export function getGrantOffersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.grantOffers>[0]>,
  options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0],
) {
  return {
    queryKey: computed(() => getGrantOffersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .grantOffers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGrantOffersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grantOffers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGrantOffersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGrantOffersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .grantOffers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGrantsQueryKey(options: Parameters<typeof client.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grants', '/grants', keyArgs] as const
}

export function getGrantsQueryOptions(options: Parameters<typeof client.grants.get>[0]) {
  return {
    queryKey: getGrantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.grants.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGrants<
  TData = Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grants.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
          ReturnType<typeof getGrantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGrantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.grants.get({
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

export function getPostGrantsMutationKey() {
  return ['grants', '/grants', 'POST'] as const
}

export function getPostGrantsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grants.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grants.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.grants.post>[0]
      options?: Parameters<typeof client.grants.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGrants<
  TError = Exclude<Awaited<ReturnType<typeof client.grants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.grants.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.grants.post>[0]
            options?: Parameters<typeof client.grants.post>[1]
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
  const mutationDefaults = getPostGrantsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGrantsGrantIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
) {
  return ['grants', '/grants/{grantId}', toValue(params)] as const
}

export function getGrantsGrantIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  options?: Parameters<ReturnType<typeof client.grants>['get']>[0],
) {
  return {
    queryKey: computed(() => getGrantsGrantIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .grants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGrantsGrantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGrantsGrantIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGrantsGrantIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .grants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGrantsGrantIdDisbursementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
) {
  return ['grants', '/grants/{grantId}/disbursements', toValue(params)] as const
}

export function getGrantsGrantIdDisbursementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  options?: Parameters<ReturnType<typeof client.grants>['disbursements']['get']>[0],
) {
  return {
    queryKey: computed(() => getGrantsGrantIdDisbursementsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .grants(toValue(params))
        .disbursements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGrantsGrantIdDisbursements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGrantsGrantIdDisbursementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['disbursements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGrantsGrantIdDisbursementsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .grants(toValue(params))
          .disbursements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGrantsGrantIdDisbursementsDisbursementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.grants>['disbursements']>[0]>,
) {
  return [
    'grants',
    '/grants/{grantId}/disbursements/{disbursementId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGrantsGrantIdDisbursementsDisbursementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.grants>['disbursements']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>[0],
) {
  return {
    queryKey: computed(() => getGrantsGrantIdDisbursementsDisbursementIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .grants(toValue(params))
        .disbursements(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGrantsGrantIdDisbursementsDisbursementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.grants>['disbursements']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGrantsGrantIdDisbursementsDisbursementIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGrantsGrantIdDisbursementsDisbursementIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .grants(toValue(params))
          .disbursements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchGrantsGrantIdDisbursementsDisbursementIdMutationKey() {
  return ['grants', '/grants/{grantId}/disbursements/{disbursementId}', 'PATCH'] as const
}

export function getPatchGrantsGrantIdDisbursementsDisbursementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.grants>['disbursements']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGrantsGrantIdDisbursementsDisbursementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .grants(toValue(params))
        .disbursements(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGrantsGrantIdDisbursementsDisbursementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.grants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.grants>['disbursements']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']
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
  const mutationDefaults = getPatchGrantsGrantIdDisbursementsDisbursementIdMutationOptions<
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
