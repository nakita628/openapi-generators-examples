import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getParticipantKey() {
  return ['participant'] as const
}

export function getPostParticipantCompleteAttachmentUploadXAmzBearerKey() {
  return ['participant', '/participant/complete-attachment-upload#X-Amz-Bearer', 'POST'] as const
}

export function usePostParticipantCompleteAttachmentUploadXAmzBearer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
      >[0]
      options: Parameters<
        (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParticipantCompleteAttachmentUploadXAmzBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
        >[0]
        options: Parameters<
          (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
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
              (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
            >[0]
            options: Parameters<
              (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.participant[
          'complete-attachment-upload#X-Amz-Bearer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostParticipantConnectionXAmzBearerKey() {
  return ['participant', '/participant/connection#X-Amz-Bearer', 'POST'] as const
}

export function usePostParticipantConnectionXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['connection#X-Amz-Bearer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['connection#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParticipantConnectionXAmzBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.participant)['connection#X-Amz-Bearer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[0]
        options: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.participant['connection#X-Amz-Bearer'].post(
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

export function getPostParticipantDisconnectXAmzBearerKey() {
  return ['participant', '/participant/disconnect#X-Amz-Bearer', 'POST'] as const
}

export function usePostParticipantDisconnectXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParticipantDisconnectXAmzBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[0]
        options: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.participant['disconnect#X-Amz-Bearer'].post(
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

export function getPostParticipantAttachmentXAmzBearerKey() {
  return ['participant', '/participant/attachment#X-Amz-Bearer', 'POST'] as const
}

export function usePostParticipantAttachmentXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParticipantAttachmentXAmzBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[0]
        options: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.participant['attachment#X-Amz-Bearer'].post(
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

export function getPostParticipantTranscriptXAmzBearerKey() {
  return ['participant', '/participant/transcript#X-Amz-Bearer', 'POST'] as const
}

export function usePostParticipantTranscriptXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParticipantTranscriptXAmzBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[0]
        options: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.participant['transcript#X-Amz-Bearer'].post(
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

export function getPostParticipantEventXAmzBearerKey() {
  return ['participant', '/participant/event#X-Amz-Bearer', 'POST'] as const
}

export function usePostParticipantEventXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['event#X-Amz-Bearer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['event#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParticipantEventXAmzBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.participant)['event#X-Amz-Bearer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[0]
        options: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.participant['event#X-Amz-Bearer'].post(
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

export function getPostParticipantMessageXAmzBearerKey() {
  return ['participant', '/participant/message#X-Amz-Bearer', 'POST'] as const
}

export function usePostParticipantMessageXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['message#X-Amz-Bearer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['message#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParticipantMessageXAmzBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.participant)['message#X-Amz-Bearer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[0]
        options: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.participant['message#X-Amz-Bearer'].post(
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

export function getPostParticipantStartAttachmentUploadXAmzBearerKey() {
  return ['participant', '/participant/start-attachment-upload#X-Amz-Bearer', 'POST'] as const
}

export function usePostParticipantStartAttachmentUploadXAmzBearer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
      >[0]
      options: Parameters<
        (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostParticipantStartAttachmentUploadXAmzBearerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
        >[0]
        options: Parameters<
          (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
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
              (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
            >[0]
            options: Parameters<
              (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.participant[
          'start-attachment-upload#X-Amz-Bearer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
