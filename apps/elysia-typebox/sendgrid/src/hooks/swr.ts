import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getPostV3MailBatchKey() {
  return ['v3', '/v3/mail/batch', 'POST'] as const
}

export function usePostV3MailBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.mail.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.mail.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v3.mail.batch.post>[0]
      options?: Parameters<typeof client.v3.mail.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3MailBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.mail.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v3.mail.batch.post>[0]
        options?: Parameters<typeof client.v3.mail.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v3.mail.batch.post>[0]
            options?: Parameters<typeof client.v3.mail.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.mail.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3MailBatchBatchIdKey(params: Parameters<typeof client.v3.mail.batch>[0]) {
  return ['v3', '/v3/mail/batch/{batch_id}', params] as const
}

export function useGetV3MailBatchBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.mail.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.mail.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3MailBatchBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.mail.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3MailBatchBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.mail.batch>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.mail.batch>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3MailBatchBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.mail.batch>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.mail.batch(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3MailSendKey() {
  return ['v3', '/v3/mail/send', 'POST'] as const
}

export function usePostV3MailSend<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.mail.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.mail.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.mail.send.post>[0]
      options?: Parameters<typeof client.v3.mail.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3MailSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.mail.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.mail.send.post>[0]
        options?: Parameters<typeof client.v3.mail.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.mail.send.post>[0]
            options?: Parameters<typeof client.v3.mail.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.mail.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
