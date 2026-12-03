import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getPostV3MailBatchMutationKey() {
  return ['v3', '/v3/mail/batch', 'POST'] as const
}

export function getPostV3MailBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.mail.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.mail.batch.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v3.mail.batch.post>[0]
      options?: Parameters<typeof client.v3.mail.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MailBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.mail.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3MailBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.mail.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.mail.batch.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v3.mail.batch.post>[0]
            options?: Parameters<typeof client.v3.mail.batch.post>[1]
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
    const mutationDefaults = getPostV3MailBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV3MailBatchBatchIdQueryKey(params: Parameters<typeof client.v3.mail.batch>[0]) {
  return ['v3', '/v3/mail/batch/{batch_id}', params] as const
}

export function getV3MailBatchBatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.mail.batch>[0],
  options?: Parameters<ReturnType<typeof client.v3.mail.batch>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3MailBatchBatchIdQueryKey>
  >({
    queryKey: getV3MailBatchBatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.mail
        .batch(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV3MailBatchBatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v3.mail.batch>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV3MailBatchBatchIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.mail.batch>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV3MailBatchBatchIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV3MailSendMutationKey() {
  return ['v3', '/v3/mail/send', 'POST'] as const
}

export function getPostV3MailSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.mail.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.mail.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.mail.send.post>[0]
      options?: Parameters<typeof client.v3.mail.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3MailSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.mail.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3MailSend<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.mail.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.mail.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.mail.send.post>[0]
            options?: Parameters<typeof client.v3.mail.send.post>[1]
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
    const mutationDefaults = getPostV3MailSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
