import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getDynamicOffersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamicOffers.get>>['error'], null>,
>(options: Parameters<typeof client.dynamicOffers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDynamicOffersQueryKey>
  >({
    queryKey: getDynamicOffersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dynamicOffers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDynamicOffers<
  TData = Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamicOffers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDynamicOffersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dynamicOffers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDynamicOffersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.dynamicOffers>[0]) {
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
      const { data, error } = await client.dynamicOffers(params).calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDynamicOffersIdCalculate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.dynamicOffers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDynamicOffersIdCalculateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.dynamicOffers>[0]) {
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
      const { data, error } = await client.dynamicOffers(params).grantOffer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDynamicOffersIdGrantOffer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.dynamicOffers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDynamicOffersIdGrantOfferMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGrantAccountsIdQueryKey(params: Parameters<typeof client.grantAccounts>[0]) {
  return ['grantAccounts', '/grantAccounts/{id}', params] as const
}

export function getGrantAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantAccounts>[0],
  options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantAccountsIdQueryKey>
  >({
    queryKey: getGrantAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grantAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGrantAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.grantAccounts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGrantAccountsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGrantAccountsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGrantOffersQueryKey(options: Parameters<typeof client.grantOffers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grantOffers', '/grantOffers', keyArgs] as const
}

export function getGrantOffersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(options: Parameters<typeof client.grantOffers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantOffersQueryKey>
  >({
    queryKey: getGrantOffersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.grantOffers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGrantOffers<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGrantOffersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grantOffers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGrantOffersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGrantOffersIdQueryKey(params: Parameters<typeof client.grantOffers>[0]) {
  return ['grantOffers', '/grantOffers/{id}', params] as const
}

export function getGrantOffersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantOffers>[0],
  options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantOffersIdQueryKey>
  >({
    queryKey: getGrantOffersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grantOffers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGrantOffersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.grantOffers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGrantOffersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGrantOffersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGrantsQueryKey(options: Parameters<typeof client.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grants', '/grants', keyArgs] as const
}

export function getGrantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grants.get>>['error'], null>,
>(options: Parameters<typeof client.grants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsQueryKey>
  >({
    queryKey: getGrantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.grants.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGrants<
  TData = Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grants.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGrantsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grants.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGrantsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostGrants<
  TError = Exclude<Awaited<ReturnType<typeof client.grants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.grants.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.grants.post>[0]
            options?: Parameters<typeof client.grants.post>[1]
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
    const mutationDefaults = getPostGrantsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getGrantsGrantIdQueryKey(params: Parameters<typeof client.grants>[0]) {
  return ['grants', '/grants/{grantId}', params] as const
}

export function getGrantsGrantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.grants>[0],
  options?: Parameters<ReturnType<typeof client.grants>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsGrantIdQueryKey>
  >({
    queryKey: getGrantsGrantIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGrantsGrantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.grants>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGrantsGrantIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGrantsGrantIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getGrantsGrantIdDisbursementsQueryKey(params: Parameters<typeof client.grants>[0]) {
  return ['grants', '/grants/{grantId}/disbursements', params] as const
}

export function getGrantsGrantIdDisbursementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grants>[0],
  options?: Parameters<ReturnType<typeof client.grants>['disbursements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsGrantIdDisbursementsQueryKey>
  >({
    queryKey: getGrantsGrantIdDisbursementsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grants(params)
        .disbursements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGrantsGrantIdDisbursements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.grants>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGrantsGrantIdDisbursementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['disbursements']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGrantsGrantIdDisbursementsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGrantsGrantIdDisbursementsDisbursementIdQueryKey(
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
) {
  return ['grants', '/grants/{grantId}/disbursements/{disbursementId}', params, params2] as const
}

export function getGrantsGrantIdDisbursementsDisbursementIdQueryOptions<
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
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsGrantIdDisbursementsDisbursementIdQueryKey>
  >({
    queryKey: getGrantsGrantIdDisbursementsDisbursementIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grants(params)
        .disbursements(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGrantsGrantIdDisbursementsDisbursementId<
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
  params: () => Parameters<typeof client.grants>[0],
  params2: () => Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGrantsGrantIdDisbursementsDisbursementIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGrantsGrantIdDisbursementsDisbursementIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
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
        .grants(params)
        .disbursements(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchGrantsGrantIdDisbursementsDisbursementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.grants>[0],
  params2: () => Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGrantsGrantIdDisbursementsDisbursementIdMutationOptions<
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
