import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getPostMarketingTransactional202609SingleEmailSendKey() {
  return ['marketing', '/marketing/transactional/2026-09/single-email/send', 'POST'] as const
}

export function usePostMarketingTransactional202609SingleEmailSend<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingTransactional202609SingleEmailSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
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
              (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.transactional['2026-09'][
          'single-email'
        ].send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMarketingTransactional202609SmtpTokensKey(
  options?: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/transactional/2026-09/smtp-tokens', keyArgs] as const
}

export function useGetMarketingTransactional202609SmtpTokens<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingTransactional202609SmtpTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.transactional['2026-09']['smtp-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingTransactional202609SmtpTokens<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingTransactional202609SmtpTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.marketing.transactional['2026-09']['smtp-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMarketingTransactional202609SmtpTokensKey() {
  return ['marketing', '/marketing/transactional/2026-09/smtp-tokens', 'POST'] as const
}

export function usePostMarketingTransactional202609SmtpTokens<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>[0]
      options?: Parameters<
        (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingTransactional202609SmtpTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']
        >[0]
        options?: Parameters<
          (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']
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
              (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.transactional['2026-09']['smtp-tokens'].post(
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

export function getGetMarketingTransactional202609SmtpTokensTokenIdKey(
  params: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
) {
  return ['marketing', '/marketing/transactional/2026-09/smtp-tokens/{tokenId}', params] as const
}

export function useGetMarketingTransactional202609SmtpTokensTokenId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingTransactional202609SmtpTokensTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.transactional['2026-09']
          ['smtp-tokens'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMarketingTransactional202609SmtpTokensTokenId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMarketingTransactional202609SmtpTokensTokenIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.marketing.transactional['2026-09']
          ['smtp-tokens'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMarketingTransactional202609SmtpTokensTokenIdKey() {
  return ['marketing', '/marketing/transactional/2026-09/smtp-tokens/{tokenId}', 'DELETE'] as const
}

export function useDeleteMarketingTransactional202609SmtpTokensTokenId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMarketingTransactional202609SmtpTokensTokenIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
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
                (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.transactional['2026-09']
          ['smtp-tokens'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMarketingTransactional202609SmtpTokensTokenIdPasswordResetKey() {
  return [
    'marketing',
    '/marketing/transactional/2026-09/smtp-tokens/{tokenId}/password-reset',
    'POST',
  ] as const
}

export function usePostMarketingTransactional202609SmtpTokensTokenIdPasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
        >['password-reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
            >['password-reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
          >['password-reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
          >['password-reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMarketingTransactional202609SmtpTokensTokenIdPasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
            >['password-reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
          >['password-reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
          >['password-reset']['post']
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
                (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
              >['password-reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
              >['password-reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.marketing.transactional['2026-09']
          ['smtp-tokens'](params)
          ['password-reset'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
