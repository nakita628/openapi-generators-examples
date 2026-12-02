import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getDeliverySlipsKey() {
  return ['delivery_slips'] as const
}

export function getInvoicesKey() {
  return ['invoices'] as const
}

export function getPaymentNoticesKey() {
  return ['payment_notices'] as const
}

export function getPurchaseOrdersKey() {
  return ['purchase_orders'] as const
}

export function getQuotationsKey() {
  return ['quotations'] as const
}

export function getReceiptsKey() {
  return ['receipts'] as const
}

export function getDeliverySlipsQueryKey(options: Parameters<typeof client.delivery_slips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delivery_slips', '/delivery_slips', keyArgs] as const
}

export function getDeliverySlipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.delivery_slips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delivery_slips.get>>['error'], null>,
>(options: Parameters<typeof client.delivery_slips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.delivery_slips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeliverySlipsQueryKey>
  >({
    queryKey: getDeliverySlipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.delivery_slips.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeliverySlips<
  TData = Extract<Awaited<ReturnType<typeof client.delivery_slips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delivery_slips.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.delivery_slips.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDeliverySlipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.delivery_slips.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDeliverySlipsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDeliverySlipsMutationKey() {
  return ['delivery_slips', '/delivery_slips', 'POST'] as const
}

export function getPostDeliverySlipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery_slips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.delivery_slips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.delivery_slips.post>[0]
      options?: Parameters<typeof client.delivery_slips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeliverySlipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery_slips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeliverySlips<
  TError = Exclude<Awaited<ReturnType<typeof client.delivery_slips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.delivery_slips.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.delivery_slips.post>[0]
            options?: Parameters<typeof client.delivery_slips.post>[1]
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
    const mutationDefaults = getPostDeliverySlipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeliverySlipsTemplatesQueryKey(
  options: Parameters<typeof client.delivery_slips.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delivery_slips', '/delivery_slips/templates', keyArgs] as const
}

export function getDeliverySlipsTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.delivery_slips.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delivery_slips.templates.get>>['error'], null>,
>(options: Parameters<typeof client.delivery_slips.templates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.delivery_slips.templates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeliverySlipsTemplatesQueryKey>
  >({
    queryKey: getDeliverySlipsTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.delivery_slips.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDeliverySlipsTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.delivery_slips.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.delivery_slips.templates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.delivery_slips.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeliverySlipsTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.delivery_slips.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDeliverySlipsTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeliverySlipsIdQueryKey(
  params: Parameters<typeof client.delivery_slips>[0],
  options: Parameters<ReturnType<typeof client.delivery_slips>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delivery_slips', '/delivery_slips/{id}', params, keyArgs] as const
}

export function getDeliverySlipsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.delivery_slips>[0],
  options: Parameters<ReturnType<typeof client.delivery_slips>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeliverySlipsIdQueryKey>
  >({
    queryKey: getDeliverySlipsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .delivery_slips(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDeliverySlipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.delivery_slips>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDeliverySlipsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.delivery_slips>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDeliverySlipsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutDeliverySlipsIdMutationKey() {
  return ['delivery_slips', '/delivery_slips/{id}', 'PUT'] as const
}

export function getPutDeliverySlipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery_slips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.delivery_slips>['put']>[0]
      options?: Parameters<ReturnType<typeof client.delivery_slips>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliverySlipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery_slips(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliverySlipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery_slips>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.delivery_slips>['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery_slips>['put']>[1]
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
    const mutationDefaults = getPutDeliverySlipsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDeliverySlipsIdCancelMutationKey() {
  return ['delivery_slips', '/delivery_slips/{id}/cancel', 'PUT'] as const
}

export function getPutDeliverySlipsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery_slips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.delivery_slips>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.delivery_slips>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliverySlipsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery_slips(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliverySlipsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery_slips>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.delivery_slips>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery_slips>['cancel']['put']>[1]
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
    const mutationDefaults = getPutDeliverySlipsIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutDeliverySlipsIdUncancelMutationKey() {
  return ['delivery_slips', '/delivery_slips/{id}/uncancel', 'PUT'] as const
}

export function getPutDeliverySlipsIdUncancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.delivery_slips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['uncancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.delivery_slips>['uncancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.delivery_slips>['uncancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDeliverySlipsIdUncancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.delivery_slips(params).uncancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDeliverySlipsIdUncancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.delivery_slips>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.delivery_slips>['uncancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.delivery_slips>['uncancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.delivery_slips>['uncancel']['put']>[1]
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
    const mutationDefaults = getPutDeliverySlipsIdUncancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInvoicesQueryKey(options: Parameters<typeof client.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices', keyArgs] as const
}

export function getInvoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(options: Parameters<typeof client.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesQueryKey>
  >({
    queryKey: getInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInvoices<
  TData = Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.invoices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getInvoicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostInvoicesMutationKey() {
  return ['invoices', '/invoices', 'POST'] as const
}

export function getPostInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invoices.post>[0]
      options?: Parameters<typeof client.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.invoices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.invoices.post>[0]
            options?: Parameters<typeof client.invoices.post>[1]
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
    const mutationDefaults = getPostInvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getInvoicesTemplatesQueryKey(
  options: Parameters<typeof client.invoices.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices/templates', keyArgs] as const
}

export function getInvoicesTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.invoices.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.templates.get>>['error'], null>,
>(options: Parameters<typeof client.invoices.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invoices.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesTemplatesQueryKey>
  >({
    queryKey: getInvoicesTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invoices.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInvoicesTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.invoices.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invoices.templates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.invoices.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInvoicesTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.invoices.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getInvoicesTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInvoicesIdQueryKey(
  params: Parameters<typeof client.invoices>[0],
  options: Parameters<ReturnType<typeof client.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invoices', '/invoices/{id}', params, keyArgs] as const
}

export function getInvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options: Parameters<ReturnType<typeof client.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesIdQueryKey>
  >({
    queryKey: getInvoicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invoices(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.invoices>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInvoicesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getInvoicesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutInvoicesIdMutationKey() {
  return ['invoices', '/invoices/{id}', 'PUT'] as const
}

export function getPutInvoicesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutInvoicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['put']>[1]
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
    const mutationDefaults = getPutInvoicesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutInvoicesIdCancelMutationKey() {
  return ['invoices', '/invoices/{id}/cancel', 'PUT'] as const
}

export function getPutInvoicesIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutInvoicesIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['cancel']['put']>[1]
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
    const mutationDefaults = getPutInvoicesIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutInvoicesIdUncancelMutationKey() {
  return ['invoices', '/invoices/{id}/uncancel', 'PUT'] as const
}

export function getPutInvoicesIdUncancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['uncancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.invoices>['uncancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.invoices>['uncancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvoicesIdUncancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invoices(params).uncancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutInvoicesIdUncancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.invoices>['uncancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.invoices>['uncancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.invoices>['uncancel']['put']>[1]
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
    const mutationDefaults = getPutInvoicesIdUncancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPaymentNoticesQueryKey(
  options: Parameters<typeof client.payment_notices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_notices', '/payment_notices', keyArgs] as const
}

export function getPaymentNoticesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payment_notices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_notices.get>>['error'], null>,
>(options: Parameters<typeof client.payment_notices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payment_notices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentNoticesQueryKey>
  >({
    queryKey: getPaymentNoticesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_notices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentNotices<
  TData = Extract<Awaited<ReturnType<typeof client.payment_notices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_notices.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.payment_notices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentNoticesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_notices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPaymentNoticesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPaymentNoticesMutationKey() {
  return ['payment_notices', '/payment_notices', 'POST'] as const
}

export function getPostPaymentNoticesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_notices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payment_notices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payment_notices.post>[0]
      options?: Parameters<typeof client.payment_notices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentNoticesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_notices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPaymentNotices<
  TError = Exclude<Awaited<ReturnType<typeof client.payment_notices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payment_notices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payment_notices.post>[0]
            options?: Parameters<typeof client.payment_notices.post>[1]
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
    const mutationDefaults = getPostPaymentNoticesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPaymentNoticesTemplatesQueryKey(
  options: Parameters<typeof client.payment_notices.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_notices', '/payment_notices/templates', keyArgs] as const
}

export function getPaymentNoticesTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_notices.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_notices.templates.get>>['error'], null>,
>(options: Parameters<typeof client.payment_notices.templates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.payment_notices.templates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentNoticesTemplatesQueryKey>
  >({
    queryKey: getPaymentNoticesTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment_notices.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentNoticesTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.payment_notices.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment_notices.templates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.payment_notices.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentNoticesTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.payment_notices.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPaymentNoticesTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPaymentNoticesIdQueryKey(
  params: Parameters<typeof client.payment_notices>[0],
  options: Parameters<ReturnType<typeof client.payment_notices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment_notices', '/payment_notices/{id}', params, keyArgs] as const
}

export function getPaymentNoticesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payment_notices>[0],
  options: Parameters<ReturnType<typeof client.payment_notices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_notices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentNoticesIdQueryKey>
  >({
    queryKey: getPaymentNoticesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment_notices(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPaymentNoticesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.payment_notices>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_notices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPaymentNoticesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.payment_notices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPaymentNoticesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPaymentNoticesIdMutationKey() {
  return ['payment_notices', '/payment_notices/{id}', 'PUT'] as const
}

export function getPutPaymentNoticesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_notices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_notices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_notices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.payment_notices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentNoticesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_notices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPaymentNoticesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_notices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_notices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payment_notices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.payment_notices>['put']>[1]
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
    const mutationDefaults = getPutPaymentNoticesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutPaymentNoticesIdCancelMutationKey() {
  return ['payment_notices', '/payment_notices/{id}/cancel', 'PUT'] as const
}

export function getPutPaymentNoticesIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_notices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_notices>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_notices>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.payment_notices>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentNoticesIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_notices(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPaymentNoticesIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_notices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_notices>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payment_notices>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.payment_notices>['cancel']['put']>[1]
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
    const mutationDefaults = getPutPaymentNoticesIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutPaymentNoticesIdUncancelMutationKey() {
  return ['payment_notices', '/payment_notices/{id}/uncancel', 'PUT'] as const
}

export function getPutPaymentNoticesIdUncancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment_notices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment_notices>['uncancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payment_notices>['uncancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.payment_notices>['uncancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentNoticesIdUncancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment_notices(params).uncancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPaymentNoticesIdUncancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment_notices>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.payment_notices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment_notices>['uncancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payment_notices>['uncancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.payment_notices>['uncancel']['put']>[1]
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
    const mutationDefaults = getPutPaymentNoticesIdUncancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPurchaseOrdersQueryKey(
  options: Parameters<typeof client.purchase_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders', keyArgs] as const
}

export function getPurchaseOrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.get>>['error'], null>,
>(options: Parameters<typeof client.purchase_orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersQueryKey>
  >({
    queryKey: getPurchaseOrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.purchase_orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPurchaseOrders<
  TData = Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.purchase_orders.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPurchaseOrdersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.purchase_orders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPurchaseOrdersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPurchaseOrdersMutationKey() {
  return ['purchase_orders', '/purchase_orders', 'POST'] as const
}

export function getPostPurchaseOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.purchase_orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.purchase_orders.post>[0]
      options?: Parameters<typeof client.purchase_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPurchaseOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.purchase_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.purchase_orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.purchase_orders.post>[0]
            options?: Parameters<typeof client.purchase_orders.post>[1]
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
    const mutationDefaults = getPostPurchaseOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPurchaseOrdersTemplatesQueryKey(
  options: Parameters<typeof client.purchase_orders.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders/templates', keyArgs] as const
}

export function getPurchaseOrdersTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.purchase_orders.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.templates.get>>['error'], null>,
>(options: Parameters<typeof client.purchase_orders.templates.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.purchase_orders.templates.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersTemplatesQueryKey>
  >({
    queryKey: getPurchaseOrdersTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.purchase_orders.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPurchaseOrdersTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.purchase_orders.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.purchase_orders.templates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.purchase_orders.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPurchaseOrdersTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.purchase_orders.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPurchaseOrdersTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPurchaseOrdersIdQueryKey(
  params: Parameters<typeof client.purchase_orders>[0],
  options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['purchase_orders', '/purchase_orders/{id}', params, keyArgs] as const
}

export function getPurchaseOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.purchase_orders>[0],
  options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPurchaseOrdersIdQueryKey>
  >({
    queryKey: getPurchaseOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .purchase_orders(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPurchaseOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.purchase_orders>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPurchaseOrdersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.purchase_orders>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPurchaseOrdersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPurchaseOrdersIdMutationKey() {
  return ['purchase_orders', '/purchase_orders/{id}', 'PUT'] as const
}

export function getPutPurchaseOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.purchase_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.purchase_orders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.purchase_orders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPurchaseOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.purchase_orders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.purchase_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.purchase_orders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.purchase_orders>['put']>[1]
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
    const mutationDefaults = getPutPurchaseOrdersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutPurchaseOrdersIdCancelMutationKey() {
  return ['purchase_orders', '/purchase_orders/{id}/cancel', 'PUT'] as const
}

export function getPutPurchaseOrdersIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.purchase_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.purchase_orders>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.purchase_orders>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPurchaseOrdersIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.purchase_orders(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPurchaseOrdersIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.purchase_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.purchase_orders>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.purchase_orders>['cancel']['put']>[1]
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
    const mutationDefaults = getPutPurchaseOrdersIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutPurchaseOrdersIdUncancelMutationKey() {
  return ['purchase_orders', '/purchase_orders/{id}/uncancel', 'PUT'] as const
}

export function getPutPurchaseOrdersIdUncancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.purchase_orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['uncancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.purchase_orders>['uncancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.purchase_orders>['uncancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPurchaseOrdersIdUncancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.purchase_orders(params).uncancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPurchaseOrdersIdUncancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.purchase_orders>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.purchase_orders>['uncancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.purchase_orders>['uncancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.purchase_orders>['uncancel']['put']>[1]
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
    const mutationDefaults = getPutPurchaseOrdersIdUncancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQuotationsQueryKey(options: Parameters<typeof client.quotations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations', keyArgs] as const
}

export function getQuotationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.get>>['error'], null>,
>(options: Parameters<typeof client.quotations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotationsQueryKey>
  >({
    queryKey: getQuotationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quotations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuotations<
  TData = Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.quotations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQuotationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.quotations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuotationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostQuotationsMutationKey() {
  return ['quotations', '/quotations', 'POST'] as const
}

export function getPostQuotationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quotations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.quotations.post>[0]
      options?: Parameters<typeof client.quotations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQuotations<
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.quotations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.quotations.post>[0]
            options?: Parameters<typeof client.quotations.post>[1]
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
    const mutationDefaults = getPostQuotationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQuotationsTemplatesQueryKey(
  options: Parameters<typeof client.quotations.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations/templates', keyArgs] as const
}

export function getQuotationsTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.quotations.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.templates.get>>['error'], null>,
>(options: Parameters<typeof client.quotations.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quotations.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotationsTemplatesQueryKey>
  >({
    queryKey: getQuotationsTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quotations.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQuotationsTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.quotations.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotations.templates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.quotations.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuotationsTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.quotations.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuotationsTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getQuotationsIdQueryKey(
  params: Parameters<typeof client.quotations>[0],
  options: Parameters<ReturnType<typeof client.quotations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotations', '/quotations/{id}', params, keyArgs] as const
}

export function getQuotationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quotations>[0],
  options: Parameters<ReturnType<typeof client.quotations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQuotationsIdQueryKey>
  >({
    queryKey: getQuotationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quotations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQuotationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.quotations>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQuotationsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.quotations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQuotationsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutQuotationsIdMutationKey() {
  return ['quotations', '/quotations/{id}', 'PUT'] as const
}

export function getPutQuotationsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQuotationsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quotations>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['put']>[1]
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
    const mutationDefaults = getPutQuotationsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotationsIdCancelMutationKey() {
  return ['quotations', '/quotations/{id}/cancel', 'PUT'] as const
}

export function getPutQuotationsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotations>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotations>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotations>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotationsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotations(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQuotationsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotations>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['cancel']['put']>[1]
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
    const mutationDefaults = getPutQuotationsIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutQuotationsIdUncancelMutationKey() {
  return ['quotations', '/quotations/{id}/uncancel', 'PUT'] as const
}

export function getPutQuotationsIdUncancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quotations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quotations>['uncancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quotations>['uncancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.quotations>['uncancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQuotationsIdUncancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quotations(params).uncancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQuotationsIdUncancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.quotations>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.quotations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.quotations>['uncancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.quotations>['uncancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.quotations>['uncancel']['put']>[1]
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
    const mutationDefaults = getPutQuotationsIdUncancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReceiptsQueryKey(options: Parameters<typeof client.receipts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['receipts', '/receipts', keyArgs] as const
}

export function getReceiptsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.receipts.get>>['error'], null>,
>(options: Parameters<typeof client.receipts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.receipts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsQueryKey>
  >({
    queryKey: getReceiptsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.receipts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReceipts<
  TData = Extract<Awaited<ReturnType<typeof client.receipts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.receipts.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.receipts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReceiptsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.receipts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReceiptsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostReceiptsMutationKey() {
  return ['receipts', '/receipts', 'POST'] as const
}

export function getPostReceiptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.receipts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.receipts.post>[0]
      options?: Parameters<typeof client.receipts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReceiptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.receipts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostReceipts<
  TError = Exclude<Awaited<ReturnType<typeof client.receipts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.receipts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.receipts.post>[0]
            options?: Parameters<typeof client.receipts.post>[1]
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
    const mutationDefaults = getPostReceiptsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getReceiptsTemplatesQueryKey(
  options: Parameters<typeof client.receipts.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['receipts', '/receipts/templates', keyArgs] as const
}

export function getReceiptsTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.receipts.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.receipts.templates.get>>['error'], null>,
>(options: Parameters<typeof client.receipts.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.receipts.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsTemplatesQueryKey>
  >({
    queryKey: getReceiptsTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.receipts.templates.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReceiptsTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.receipts.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.receipts.templates.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.receipts.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReceiptsTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.receipts.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReceiptsTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReceiptsIdQueryKey(
  params: Parameters<typeof client.receipts>[0],
  options: Parameters<ReturnType<typeof client.receipts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['receipts', '/receipts/{id}', params, keyArgs] as const
}

export function getReceiptsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.receipts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.receipts>[0],
  options: Parameters<ReturnType<typeof client.receipts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.receipts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReceiptsIdQueryKey>
  >({
    queryKey: getReceiptsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .receipts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createReceiptsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.receipts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.receipts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.receipts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.receipts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReceiptsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.receipts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReceiptsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutReceiptsIdMutationKey() {
  return ['receipts', '/receipts/{id}', 'PUT'] as const
}

export function getPutReceiptsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.receipts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.receipts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.receipts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.receipts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReceiptsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.receipts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutReceiptsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.receipts>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.receipts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.receipts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.receipts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.receipts>['put']>[1]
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
    const mutationDefaults = getPutReceiptsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutReceiptsIdCancelMutationKey() {
  return ['receipts', '/receipts/{id}/cancel', 'PUT'] as const
}

export function getPutReceiptsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.receipts>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.receipts>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.receipts>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.receipts>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReceiptsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.receipts(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutReceiptsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.receipts>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.receipts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.receipts>['cancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.receipts>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.receipts>['cancel']['put']>[1]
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
    const mutationDefaults = getPutReceiptsIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutReceiptsIdUncancelMutationKey() {
  return ['receipts', '/receipts/{id}/uncancel', 'PUT'] as const
}

export function getPutReceiptsIdUncancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.receipts>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.receipts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.receipts>['uncancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.receipts>['uncancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.receipts>['uncancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReceiptsIdUncancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.receipts(params).uncancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutReceiptsIdUncancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.receipts>['uncancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.receipts>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.receipts>['uncancel']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.receipts>['uncancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.receipts>['uncancel']['put']>[1]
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
    const mutationDefaults = getPutReceiptsIdUncancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
