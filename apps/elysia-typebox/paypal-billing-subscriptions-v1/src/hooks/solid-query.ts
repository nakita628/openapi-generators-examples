import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1BillingPlansQueryKey(
  options?: Parameters<typeof client.v1.billing.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/plans', keyArgs] as const
}

export function getV1BillingPlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.billing.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.billing.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.billing.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingPlansQueryKey>
  >({
    queryKey: getV1BillingPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.billing.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1BillingPlans<
  TData = Extract<Awaited<ReturnType<typeof client.v1.billing.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.plans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.billing.plans.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1BillingPlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.billing.plans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1BillingPlansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1BillingPlansMutationKey() {
  return ['v1', '/v1/billing/plans', 'POST'] as const
}

export function getPostV1BillingPlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.billing.plans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.billing.plans.post>[0]
      options?: Parameters<typeof client.v1.billing.plans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing.plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.billing.plans.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.billing.plans.post>[0]
            options?: Parameters<typeof client.v1.billing.plans.post>[1]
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
    const mutationDefaults = getPostV1BillingPlansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1BillingPlansIdQueryKey(params: Parameters<typeof client.v1.billing.plans>[0]) {
  return ['v1', '/v1/billing/plans/{id}', params] as const
}

export function getV1BillingPlansIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.plans>[0],
  options?: Parameters<ReturnType<typeof client.v1.billing.plans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingPlansIdQueryKey>
  >({
    queryKey: getV1BillingPlansIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.billing
        .plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1BillingPlansId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.billing.plans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1BillingPlansIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.billing.plans>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1BillingPlansIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchV1BillingPlansIdMutationKey() {
  return ['v1', '/v1/billing/plans/{id}', 'PATCH'] as const
}

export function getPatchV1BillingPlansIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BillingPlansIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing.plans(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1BillingPlansId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.plans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.billing.plans>['patch']>[1]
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
    const mutationDefaults = getPatchV1BillingPlansIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1BillingPlansIdActivateMutationKey() {
  return ['v1', '/v1/billing/plans/{id}/activate', 'POST'] as const
}

export function getPostV1BillingPlansIdActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingPlansIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing.plans(params).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingPlansIdActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.plans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['activate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.billing.plans>['activate']['post']>[1]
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
    const mutationDefaults = getPostV1BillingPlansIdActivateMutationOptions<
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

export function getPostV1BillingPlansIdDeactivateMutationKey() {
  return ['v1', '/v1/billing/plans/{id}/deactivate', 'POST'] as const
}

export function getPostV1BillingPlansIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingPlansIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing.plans(params).deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingPlansIdDeactivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.plans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.billing.plans>['deactivate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.plans>['deactivate']['post']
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
    const mutationDefaults = getPostV1BillingPlansIdDeactivateMutationOptions<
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

export function getPostV1BillingPlansIdUpdatePricingSchemesMutationKey() {
  return ['v1', '/v1/billing/plans/{id}/update-pricing-schemes', 'POST'] as const
}

export function getPostV1BillingPlansIdUpdatePricingSchemesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingPlansIdUpdatePricingSchemesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing
        .plans(params)
        ['update-pricing-schemes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingPlansIdUpdatePricingSchemes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.plans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.plans>['update-pricing-schemes']['post']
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
    const mutationDefaults = getPostV1BillingPlansIdUpdatePricingSchemesMutationOptions<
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

export function getPostV1BillingSubscriptionsMutationKey() {
  return ['v1', '/v1/billing/subscriptions', 'POST'] as const
}

export function getPostV1BillingSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.billing.subscriptions.post>[0]
      options?: Parameters<typeof client.v1.billing.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.billing.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.billing.subscriptions.post>[0]
            options?: Parameters<typeof client.v1.billing.subscriptions.post>[1]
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
    const mutationDefaults = getPostV1BillingSubscriptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1BillingSubscriptionsIdQueryKey(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/subscriptions/{id}', params, keyArgs] as const
}

export function getV1BillingSubscriptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingSubscriptionsIdQueryKey>
  >({
    queryKey: getV1BillingSubscriptionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.billing
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1BillingSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1BillingSubscriptionsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1BillingSubscriptionsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchV1BillingSubscriptionsIdMutationKey() {
  return ['v1', '/v1/billing/subscriptions/{id}', 'PATCH'] as const
}

export function getPatchV1BillingSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BillingSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing.subscriptions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1BillingSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['patch']>[1]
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
    const mutationDefaults = getPatchV1BillingSubscriptionsIdMutationOptions<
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

export function getPostV1BillingSubscriptionsIdReviseMutationKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/revise', 'POST'] as const
}

export function getPostV1BillingSubscriptionsIdReviseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingSubscriptionsIdReviseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing
        .subscriptions(params)
        .revise.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingSubscriptionsIdRevise<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['revise']['post']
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
    const mutationDefaults = getPostV1BillingSubscriptionsIdReviseMutationOptions<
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

export function getPostV1BillingSubscriptionsIdSuspendMutationKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/suspend', 'POST'] as const
}

export function getPostV1BillingSubscriptionsIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingSubscriptionsIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing
        .subscriptions(params)
        .suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingSubscriptionsIdSuspend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['suspend']['post']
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
    const mutationDefaults = getPostV1BillingSubscriptionsIdSuspendMutationOptions<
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

export function getPostV1BillingSubscriptionsIdCancelMutationKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/cancel', 'POST'] as const
}

export function getPostV1BillingSubscriptionsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingSubscriptionsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing
        .subscriptions(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingSubscriptionsIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['cancel']['post']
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
    const mutationDefaults = getPostV1BillingSubscriptionsIdCancelMutationOptions<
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

export function getPostV1BillingSubscriptionsIdActivateMutationKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/activate', 'POST'] as const
}

export function getPostV1BillingSubscriptionsIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingSubscriptionsIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing
        .subscriptions(params)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingSubscriptionsIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['activate']['post']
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
    const mutationDefaults = getPostV1BillingSubscriptionsIdActivateMutationOptions<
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

export function getPostV1BillingSubscriptionsIdCaptureMutationKey() {
  return ['v1', '/v1/billing/subscriptions/{id}/capture', 'POST'] as const
}

export function getPostV1BillingSubscriptionsIdCaptureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.billing.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingSubscriptionsIdCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.billing
        .subscriptions(params)
        .capture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1BillingSubscriptionsIdCapture<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.billing.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.billing.subscriptions>['capture']['post']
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
    const mutationDefaults = getPostV1BillingSubscriptionsIdCaptureMutationOptions<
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

export function getV1BillingSubscriptionsIdTransactionsQueryKey(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing/subscriptions/{id}/transactions', params, keyArgs] as const
}

export function getV1BillingSubscriptionsIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.billing.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingSubscriptionsIdTransactionsQueryKey>
  >({
    queryKey: getV1BillingSubscriptionsIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.billing
        .subscriptions(params)
        .transactions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1BillingSubscriptionsIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.billing.subscriptions>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1BillingSubscriptionsIdTransactionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.billing.subscriptions>['transactions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1BillingSubscriptionsIdTransactionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
