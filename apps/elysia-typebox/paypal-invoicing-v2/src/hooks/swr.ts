import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2InvoicingInvoicesKey(
  options?: Parameters<typeof client.v2.invoicing.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoicing/invoices', keyArgs] as const
}

export function useGetV2InvoicingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.invoicing.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InvoicingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.invoicing.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.invoicing.invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2InvoicingInvoicesKey() {
  return ['v2', '/v2/invoicing/invoices', 'POST'] as const
}

export function usePostV2InvoicingInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoicing.invoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.invoicing.invoices.post>[0]
      options?: Parameters<typeof client.v2.invoicing.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.invoicing.invoices.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.invoicing.invoices.post>[0]
        options?: Parameters<typeof client.v2.invoicing.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.invoicing.invoices.post>[0]
            options?: Parameters<typeof client.v2.invoicing.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing.invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicingInvoicesInvoiceIdSendKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/send', 'POST'] as const
}

export function usePostV2InvoicingInvoicesInvoiceIdSend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingInvoicesInvoiceIdSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['send']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicingInvoicesInvoiceIdRemindKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/remind', 'POST'] as const
}

export function usePostV2InvoicingInvoicesInvoiceIdRemind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingInvoicesInvoiceIdRemindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['remind']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .remind.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicingInvoicesInvoiceIdCancelKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/cancel', 'POST'] as const
}

export function usePostV2InvoicingInvoicesInvoiceIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingInvoicesInvoiceIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicingInvoicesInvoiceIdPaymentsKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/payments', 'POST'] as const
}

export function usePostV2InvoicingInvoicesInvoiceIdPayments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingInvoicesInvoiceIdPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['payments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/payments/{transaction_id}', 'DELETE'] as const
}

export function useDeleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['payments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['payments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .payments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicingInvoicesInvoiceIdRefundsKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/refunds', 'POST'] as const
}

export function usePostV2InvoicingInvoicesInvoiceIdRefunds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingInvoicesInvoiceIdRefundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['refunds']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .refunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/refunds/{transaction_id}', 'DELETE'] as const
}

export function useDeleteV2InvoicingInvoicesInvoiceIdRefundsTransactionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['refunds']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .refunds(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicingInvoicesInvoiceIdGenerateQrCodeKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}/generate-qr-code', 'POST'] as const
}

export function usePostV2InvoicingInvoicesInvoiceIdGenerateQrCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingInvoicesInvoiceIdGenerateQrCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.invoicing.invoices>['generate-qr-code']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          ['generate-qr-code'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicingGenerateNextInvoiceNumberKey() {
  return ['v2', '/v2/invoicing/generate-next-invoice-number', 'POST'] as const
}

export function usePostV2InvoicingGenerateNextInvoiceNumber<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>[0]
      options?: Parameters<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingGenerateNextInvoiceNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.invoicing)['generate-next-invoice-number']['post']>[0]
        options?: Parameters<
          (typeof client.v2.invoicing)['generate-next-invoice-number']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.v2.invoicing)['generate-next-invoice-number']['post']
            >[0]
            options?: Parameters<
              (typeof client.v2.invoicing)['generate-next-invoice-number']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing['generate-next-invoice-number'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InvoicingInvoicesInvoiceIdKey(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
) {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}', params] as const
}

export function useGetV2InvoicingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingInvoicesInvoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InvoicingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingInvoicesInvoiceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2InvoicingInvoicesInvoiceIdKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}', 'PUT'] as const
}

export function usePutV2InvoicingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2InvoicingInvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2InvoicingInvoicesInvoiceIdKey() {
  return ['v2', '/v2/invoicing/invoices/{invoice_id}', 'DELETE'] as const
}

export function useDeleteV2InvoicingInvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2InvoicingInvoicesInvoiceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.invoices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .invoices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2InvoicingSearchInvoicesKey() {
  return ['v2', '/v2/invoicing/search-invoices', 'POST'] as const
}

export function usePostV2InvoicingSearchInvoices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.invoicing)['search-invoices']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.invoicing)['search-invoices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[0]
      options?: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingSearchInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.invoicing)['search-invoices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[0]
        options?: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[0]
            options?: Parameters<(typeof client.v2.invoicing)['search-invoices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing['search-invoices'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InvoicingTemplatesKey(
  options?: Parameters<typeof client.v2.invoicing.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoicing/templates', keyArgs] as const
}

export function useGetV2InvoicingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.invoicing.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InvoicingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.invoicing.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.invoicing.templates.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2InvoicingTemplatesKey() {
  return ['v2', '/v2/invoicing/templates', 'POST'] as const
}

export function usePostV2InvoicingTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoicing.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.invoicing.templates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.invoicing.templates.post>[0]
      options?: Parameters<typeof client.v2.invoicing.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2InvoicingTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.invoicing.templates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.invoicing.templates.post>[0]
        options?: Parameters<typeof client.v2.invoicing.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.invoicing.templates.post>[0]
            options?: Parameters<typeof client.v2.invoicing.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InvoicingTemplatesTemplateIdKey(
  params: Parameters<typeof client.v2.invoicing.templates>[0],
) {
  return ['v2', '/v2/invoicing/templates/{template_id}', params] as const
}

export function useGetV2InvoicingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InvoicingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingTemplatesTemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2InvoicingTemplatesTemplateIdKey() {
  return ['v2', '/v2/invoicing/templates/{template_id}', 'PUT'] as const
}

export function usePutV2InvoicingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2InvoicingTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .templates(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2InvoicingTemplatesTemplateIdKey() {
  return ['v2', '/v2/invoicing/templates/{template_id}', 'DELETE'] as const
}

export function useDeleteV2InvoicingTemplatesTemplateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoicing.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2InvoicingTemplatesTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.invoicing.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.invoicing.templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.invoicing
          .templates(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2InvoicingAccountingSyncMerchantConnectionsKey() {
  return ['v2', '/v2/invoicing/accounting-sync/merchant/connections'] as const
}

export function useGetV2InvoicingAccountingSyncMerchantConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingAccountingSyncMerchantConnectionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.invoicing['accounting-sync'].merchant.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InvoicingAccountingSyncMerchantConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingAccountingSyncMerchantConnectionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v2.invoicing)['accounting-sync']['merchant']['connections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.invoicing['accounting-sync'].merchant.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2InvoicingAccountingSyncInvoicesIdConnectionsKey(
  params: Parameters<(typeof client.v2.invoicing)['accounting-sync']['invoices']>[0],
) {
  return ['v2', '/v2/invoicing/accounting-sync/invoices/{id}/connections', params] as const
}

export function useGetV2InvoicingAccountingSyncInvoicesIdConnections<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['invoices']>['connections']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingAccountingSyncInvoicesIdConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing['accounting-sync']
          .invoices(params)
          .connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2InvoicingAccountingSyncInvoicesIdConnections<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.invoicing)['accounting-sync']['invoices']>['connections']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2InvoicingAccountingSyncInvoicesIdConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.invoicing['accounting-sync']
          .invoices(params)
          .connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
