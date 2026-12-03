import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getPostMarketingTransactional202609SingleEmailSendMutationKey() {
  return ['marketing', '/marketing/transactional/2026-09/single-email/send', 'POST'] as const
}

export function getPostMarketingTransactional202609SingleEmailSendMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingTransactional202609SingleEmailSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.transactional['2026-09'][
        'single-email'
      ].send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketingTransactional202609SingleEmailSend<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']>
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
              ReturnType<
                (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.transactional)['2026-09']['single-email']['send']['post']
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
    const mutationDefaults = getPostMarketingTransactional202609SingleEmailSendMutationOptions<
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

export function getMarketingTransactional202609SmtpTokensQueryKey(
  options?: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/transactional/2026-09/smtp-tokens', keyArgs] as const
}

export function getMarketingTransactional202609SmtpTokensQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingTransactional202609SmtpTokensQueryKey>
  >({
    queryKey: getMarketingTransactional202609SmtpTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.transactional['2026-09']['smtp-tokens'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingTransactional202609SmtpTokens<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>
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
              ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketingTransactional202609SmtpTokensQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingTransactional202609SmtpTokensQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostMarketingTransactional202609SmtpTokensMutationKey() {
  return ['marketing', '/marketing/transactional/2026-09/smtp-tokens', 'POST'] as const
}

export function getPostMarketingTransactional202609SmtpTokensMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>[0]
      options?: Parameters<
        (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingTransactional202609SmtpTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.transactional['2026-09']['smtp-tokens'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketingTransactional202609SmtpTokens<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>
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
              ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.transactional)['2026-09']['smtp-tokens']['post']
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
    const mutationDefaults = getPostMarketingTransactional202609SmtpTokensMutationOptions<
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

export function getMarketingTransactional202609SmtpTokensTokenIdQueryKey(
  params: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
) {
  return ['marketing', '/marketing/transactional/2026-09/smtp-tokens/{tokenId}', params] as const
}

export function getMarketingTransactional202609SmtpTokensTokenIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingTransactional202609SmtpTokensTokenIdQueryKey>
  >({
    queryKey: getMarketingTransactional202609SmtpTokensTokenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.transactional['2026-09']
        ['smtp-tokens'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingTransactional202609SmtpTokensTokenId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketingTransactional202609SmtpTokensTokenIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingTransactional202609SmtpTokensTokenIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteMarketingTransactional202609SmtpTokensTokenIdMutationKey() {
  return ['marketing', '/marketing/transactional/2026-09/smtp-tokens/{tokenId}', 'DELETE'] as const
}

export function getDeleteMarketingTransactional202609SmtpTokensTokenIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingTransactional202609SmtpTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.transactional['2026-09']
        ['smtp-tokens'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMarketingTransactional202609SmtpTokensTokenId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.marketing.transactional)['2026-09']['smtp-tokens']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
    const mutationDefaults = getDeleteMarketingTransactional202609SmtpTokensTokenIdMutationOptions<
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

export function getPostMarketingTransactional202609SmtpTokensTokenIdPasswordResetMutationKey() {
  return [
    'marketing',
    '/marketing/transactional/2026-09/smtp-tokens/{tokenId}/password-reset',
    'POST',
  ] as const
}

export function getPostMarketingTransactional202609SmtpTokensTokenIdPasswordResetMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingTransactional202609SmtpTokensTokenIdPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.transactional['2026-09']
        ['smtp-tokens'](params)
        ['password-reset'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketingTransactional202609SmtpTokensTokenIdPasswordReset<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.marketing.transactional)['2026-09']['smtp-tokens']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
      getPostMarketingTransactional202609SmtpTokensTokenIdPasswordResetMutationOptions<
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
