import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getGetCrmObjects202609CommercePaymentsKey(
  options?: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/objects/2026-09/commerce_payments', keyArgs] as const
}

export function useGetCrmObjects202609CommercePayments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609CommercePaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.objects['2026-09'].commerce_payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjects202609CommercePayments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609CommercePaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.objects['2026-09'].commerce_payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmObjects202609CommercePaymentsKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments', 'POST'] as const
}

export function usePostCrmObjects202609CommercePayments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']['post']>[0]
      options?: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']['post']>[0]
        options?: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']['post']>[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].commerce_payments.post(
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

export function getPostCrmObjects202609CommercePaymentsBatchArchiveKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/batch/archive', 'POST'] as const
}

export function usePostCrmObjects202609CommercePaymentsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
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
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects[
          '2026-09'
        ].commerce_payments.batch.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609CommercePaymentsBatchCreateKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/batch/create', 'POST'] as const
}

export function usePostCrmObjects202609CommercePaymentsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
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
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects[
          '2026-09'
        ].commerce_payments.batch.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609CommercePaymentsBatchReadKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/batch/read', 'POST'] as const
}

export function usePostCrmObjects202609CommercePaymentsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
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
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects[
          '2026-09'
        ].commerce_payments.batch.read.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609CommercePaymentsBatchUpdateKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/batch/update', 'POST'] as const
}

export function usePostCrmObjects202609CommercePaymentsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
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
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects[
          '2026-09'
        ].commerce_payments.batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609CommercePaymentsBatchUpsertKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/batch/upsert', 'POST'] as const
}

export function usePostCrmObjects202609CommercePaymentsBatchUpsert<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsBatchUpsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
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
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['batch']['upsert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects[
          '2026-09'
        ].commerce_payments.batch.upsert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609CommercePaymentsGdprDeleteKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/gdpr-delete', 'POST'] as const
}

export function usePostCrmObjects202609CommercePaymentsGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsGdprDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']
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
              (typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['gdpr-delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].commerce_payments[
          'gdpr-delete'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrmObjects202609CommercePaymentsMergeKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/merge', 'POST'] as const
}

export function usePostCrmObjects202609CommercePaymentsMerge<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']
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
              (typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['merge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].commerce_payments.merge.post(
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

export function getPostCrmObjects202609CommercePaymentsSearchKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/search', 'POST'] as const
}

export function usePostCrmObjects202609CommercePaymentsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmObjects202609CommercePaymentsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']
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
              (typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.objects)['2026-09']['commerce_payments']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'].commerce_payments.search.post(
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

export function getGetCrmObjects202609CommercePaymentsCommercePaymentIdKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/objects/2026-09/commerce_payments/{commercePaymentId}',
    params,
    keyArgs,
  ] as const
}

export function useGetCrmObjects202609CommercePaymentsCommercePaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609CommercePaymentsCommercePaymentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09']
          .commerce_payments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjects202609CommercePaymentsCommercePaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609CommercePaymentsCommercePaymentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09']
          .commerce_payments(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCrmObjects202609CommercePaymentsCommercePaymentIdKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/{commercePaymentId}', 'DELETE'] as const
}

export function useDeleteCrmObjects202609CommercePaymentsCommercePaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmObjects202609CommercePaymentsCommercePaymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']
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
              ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09']
          .commerce_payments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmObjects202609CommercePaymentsCommercePaymentIdKey() {
  return ['crm', '/crm/objects/2026-09/commerce_payments/{commercePaymentId}', 'PATCH'] as const
}

export function usePatchCrmObjects202609CommercePaymentsCommercePaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmObjects202609CommercePaymentsCommercePaymentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']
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
              ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09']
          .commerce_payments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmObjects202609CommercePaymentsCommercePaymentIdAssociationsToObjectTypeKey(
  params: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['associations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['associations']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/objects/2026-09/commerce_payments/{commercePaymentId}/associations/{toObjectType}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCrmObjects202609CommercePaymentsCommercePaymentIdAssociationsToObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['associations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['commerce_payments']
              >['associations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['associations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609CommercePaymentsCommercePaymentIdAssociationsToObjectTypeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['commerce_payments']
              >['associations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09']
          .commerce_payments(params)
          .associations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmObjects202609CommercePaymentsCommercePaymentIdAssociationsToObjectType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['associations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']['commerce_payments']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['associations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['commerce_payments']
              >['associations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.crm.objects)['2026-09']['commerce_payments']>['associations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmObjects202609CommercePaymentsCommercePaymentIdAssociationsToObjectTypeKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.crm.objects)['2026-09']['commerce_payments']
              >['associations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crm.objects['2026-09']
          .commerce_payments(params)
          .associations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{fromObjectType}/{fromObjectId}/associations/default/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function usePutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.crm.objects)['2026-09']>
            >['associations']['default']
          >
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']['default']
    >
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']>
                >['associations']['default']
              >
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']>
              >['associations']['default']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']>
              >['associations']['default']
            >
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutCrmObjects202609FromObjectTypeFromObjectIdAssociationsDefaultToObjectTypeToObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.crm.objects)['2026-09']>
                >['associations']['default']
              >
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']>
              >['associations']['default']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.objects)['2026-09']>
              >['associations']['default']
            >
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm.objects)['2026-09']>
                  >['associations']['default']
                >
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<(typeof client.crm.objects)['2026-09']>
                  >['associations']['default']
                >
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'](params)(params2)
          .associations.default(params3)(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'PUT',
  ] as const
}

export function usePutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'](params)(params2)
          .associations(params3)(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdKey() {
  return [
    'crm',
    '/crm/objects/2026-09/{objectType}/{objectId}/associations/{toObjectType}/{toObjectId}',
    'DELETE',
  ] as const
}

export function useDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.objects)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.objects)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
  >[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteCrmObjects202609ObjectTypeObjectIdAssociationsToObjectTypeToObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
              >
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
            >
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<(typeof client.crm.objects)['2026-09']>>['associations']
                >
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.objects['2026-09'](params)(params2)
          .associations(params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
