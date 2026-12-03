import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getV2InvoicingInvoicesQueryKey(
  options?: Parameters<typeof client.v2.invoicing.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoicing/invoices', keyArgs] as const
}

export function getV2InvoicingInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.invoicing.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicingInvoicesQueryKey>
  >({
    queryKey: getV2InvoicingInvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.invoicing.invoices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2InvoicingInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2InvoicingInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.invoicing.invoices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2InvoicingInvoicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV2InvoicingInvoicesMutationKey() {
  return ['v2', '/v2/invoicing/invoices', 'POST'] as const
}

export function getPostV2InvoicingInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.invoicing.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.invoicing.invoices.post>[0]
      options?: Parameters<typeof client.v2.invoicing.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.invoicing.invoices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.invoicing.invoices.post>[0]
            options?: Parameters<typeof client.v2.invoicing.invoices.post>[1]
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
    const mutationDefaults = getPostV2InvoicingInvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV2InvoicingInvoicesInvoiceIdSendMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/send', 'POST'] as const
}

export function getPostV2InvoicingInvoicesInvoiceIdSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingInvoicesInvoiceIdSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.invoices(params).send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingInvoicesInvoiceIdSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[1]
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
    const mutationDefaults = getPostV2InvoicingInvoicesInvoiceIdSendMutationOptions<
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

export function getPostV2InvoicingInvoicesInvoiceIdRemindMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/remind', 'POST'] as const
}

export function getPostV2InvoicingInvoicesInvoiceIdRemindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingInvoicesInvoiceIdRemindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.invoices(params).remind.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingInvoicesInvoiceIdRemind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']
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
    const mutationDefaults = getPostV2InvoicingInvoicesInvoiceIdRemindMutationOptions<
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

export function getPostV2InvoicingInvoicesInvoiceIdCancelMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/cancel', 'POST'] as const
}

export function getPostV2InvoicingInvoicesInvoiceIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingInvoicesInvoiceIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.invoices(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingInvoicesInvoiceIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']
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
    const mutationDefaults = getPostV2InvoicingInvoicesInvoiceIdCancelMutationOptions<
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

export function getPostV2InvoicingInvoicesInvoiceIdPaymentsMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/payments', 'POST'] as const
}

export function getPostV2InvoicingInvoicesInvoiceIdPaymentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingInvoicesInvoiceIdPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing
        .invoices(params)
        .payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']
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
    const mutationDefaults = getPostV2InvoicingInvoicesInvoiceIdPaymentsMutationOptions<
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

export function getDeleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/payments/{transaction_id}', 'DELETE'] as const
}

export function getDeleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing
        .invoices(params)
        .payments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  params2: () => Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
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
    const mutationDefaults =
      getDeleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdMutationOptions<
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

export function getPostV2InvoicingInvoicesInvoiceIdRefundsMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/refunds', 'POST'] as const
}

export function getPostV2InvoicingInvoicesInvoiceIdRefundsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingInvoicesInvoiceIdRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.invoices(params).refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingInvoicesInvoiceIdRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']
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
    const mutationDefaults = getPostV2InvoicingInvoicesInvoiceIdRefundsMutationOptions<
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

export function getDeleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/refunds/{transaction_id}', 'DELETE'] as const
}

export function getDeleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing
        .invoices(params)
        .refunds(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  params2: () => Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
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
    const mutationDefaults =
      getDeleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdMutationOptions<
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

export function getPostV2InvoicingInvoicesInvoiceIdGenerateQrCodeMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/generate-qr-code', 'POST'] as const
}

export function getPostV2InvoicingInvoicesInvoiceIdGenerateQrCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingInvoicesInvoiceIdGenerateQrCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing
        .invoices(params)
        ['generate-qr-code'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingInvoicesInvoiceIdGenerateQrCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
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
    const mutationDefaults = getPostV2InvoicingInvoicesInvoiceIdGenerateQrCodeMutationOptions<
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

export function getPostV2InvoicingGenerateNextInvoiceNumberMutationKey() {
  return ['v2', '/v2/invoicing/generate-next-invoice-number', 'POST'] as const
}

export function getPostV2InvoicingGenerateNextInvoiceNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>[0]
      options?: Parameters<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingGenerateNextInvoiceNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing['generate-next-invoice-number'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingGenerateNextInvoiceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v2.invoicing)['generate-next-invoice-number']['post']
            >[0]
            options?: Parameters<
              (typeof client.v2.invoicing)['generate-next-invoice-number']['post']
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
    const mutationDefaults = getPostV2InvoicingGenerateNextInvoiceNumberMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2InvoicingInvoicesInvoiceIdQueryKey(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
) {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}', params] as const
}

export function getV2InvoicingInvoicesInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicingInvoicesInvoiceIdQueryKey>
  >({
    queryKey: getV2InvoicingInvoicesInvoiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.invoicing
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2InvoicingInvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2InvoicingInvoicesInvoiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2InvoicingInvoicesInvoiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV2InvoicingInvoicesInvoiceIdMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}', 'PUT'] as const
}

export function getPutV2InvoicingInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2InvoicingInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.invoices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV2InvoicingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[1]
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
    const mutationDefaults = getPutV2InvoicingInvoicesInvoiceIdMutationOptions<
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

export function getDeleteV2InvoicingInvoicesInvoiceIdMutationKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}', 'DELETE'] as const
}

export function getDeleteV2InvoicingInvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2InvoicingInvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.invoices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2InvoicingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[1]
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
    const mutationDefaults = getDeleteV2InvoicingInvoicesInvoiceIdMutationOptions<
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

export function getPostV2InvoicingSearchInvoicesMutationKey() {
  return ['v2', '/v2/invoicing/search-invoices', 'POST'] as const
}

export function getPostV2InvoicingSearchInvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.invoicing)['search-invoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.invoicing)['search-invoices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[0]
      options?: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingSearchInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing['search-invoices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingSearchInvoices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.invoicing)['search-invoices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.invoicing)['search-invoices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[0]
            options?: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[1]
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
    const mutationDefaults = getPostV2InvoicingSearchInvoicesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2InvoicingTemplatesQueryKey(
  options?: Parameters<typeof client.v2.invoicing.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoicing/templates', keyArgs] as const
}

export function getV2InvoicingTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.invoicing.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicingTemplatesQueryKey>
  >({
    queryKey: getV2InvoicingTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.invoicing.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2InvoicingTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2InvoicingTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.invoicing.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2InvoicingTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV2InvoicingTemplatesMutationKey() {
  return ['v2', '/v2/invoicing/templates', 'POST'] as const
}

export function getPostV2InvoicingTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.invoicing.templates.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.invoicing.templates.post>[0]
      options?: Parameters<typeof client.v2.invoicing.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2InvoicingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.invoicing.templates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.invoicing.templates.post>[0]
            options?: Parameters<typeof client.v2.invoicing.templates.post>[1]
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
    const mutationDefaults = getPostV2InvoicingTemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2InvoicingTemplatesTemplateIdQueryKey(
  params: Parameters<typeof client.v2.invoicing.templates>[0],
) {
  return ['v2', '/v2/invoicing/templates/{template_id}', params] as const
}

export function getV2InvoicingTemplatesTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.templates>[0],
  options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicingTemplatesTemplateIdQueryKey>
  >({
    queryKey: getV2InvoicingTemplatesTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.invoicing
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2InvoicingTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.invoicing.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2InvoicingTemplatesTemplateIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2InvoicingTemplatesTemplateIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV2InvoicingTemplatesTemplateIdMutationKey() {
  return ['v2', '/v2/invoicing/templates/{template_id}', 'PUT'] as const
}

export function getPutV2InvoicingTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2InvoicingTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.templates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV2InvoicingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[1]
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
    const mutationDefaults = getPutV2InvoicingTemplatesTemplateIdMutationOptions<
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

export function getDeleteV2InvoicingTemplatesTemplateIdMutationKey() {
  return ['v2', '/v2/invoicing/templates/{template_id}', 'DELETE'] as const
}

export function getDeleteV2InvoicingTemplatesTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoicing.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2InvoicingTemplatesTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoicing.templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV2InvoicingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.invoicing.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[1]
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
    const mutationDefaults = getDeleteV2InvoicingTemplatesTemplateIdMutationOptions<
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

export function getV2InvoicingAccountingSyncMerchantConnectionsQueryKey() {
  return ['v2', '/v2/invoicing/accounting-sync/merchant/connections'] as const
}

export function getV2InvoicingAccountingSyncMerchantConnectionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicingAccountingSyncMerchantConnectionsQueryKey>
  >({
    queryKey: getV2InvoicingAccountingSyncMerchantConnectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.invoicing['accounting-sync'].merchant.connections.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function createV2InvoicingAccountingSyncMerchantConnections<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2InvoicingAccountingSyncMerchantConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2InvoicingAccountingSyncMerchantConnectionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2InvoicingAccountingSyncInvoicesIdConnectionsQueryKey(
  params: Parameters<(typeof client.v2.invoicing)['accounting-sync']['invoices']>[0],
) {
  return ['v2', '/v2/invoicing/accounting-sync/invoices/{id}/connections', params] as const
}

export function getV2InvoicingAccountingSyncInvoicesIdConnectionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.invoicing)['accounting-sync']['invoices']
        >['connections']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.invoicing)['accounting-sync']['invoices']
        >['connections']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.invoicing)['accounting-sync']['invoices']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.invoicing)['accounting-sync']['invoices']>['connections']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2.invoicing)['accounting-sync']['invoices']
          >['connections']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicingAccountingSyncInvoicesIdConnectionsQueryKey>
  >({
    queryKey: getV2InvoicingAccountingSyncInvoicesIdConnectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.invoicing['accounting-sync']
        .invoices(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2InvoicingAccountingSyncInvoicesIdConnections<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.invoicing)['accounting-sync']['invoices']
        >['connections']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.invoicing)['accounting-sync']['invoices']
        >['connections']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v2.invoicing)['accounting-sync']['invoices']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v2.invoicing)['accounting-sync']['invoices']
                >['connections']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2InvoicingAccountingSyncInvoicesIdConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['invoices']>['connections']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2InvoicingAccountingSyncInvoicesIdConnectionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
