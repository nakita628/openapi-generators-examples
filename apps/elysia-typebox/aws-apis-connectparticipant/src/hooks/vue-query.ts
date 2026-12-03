import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getParticipantKey() {
  return ['participant'] as const
}

export function getPostParticipantCompleteAttachmentUploadXAmzBearerMutationKey() {
  return ['participant', '/participant/complete-attachment-upload#X-Amz-Bearer', 'POST'] as const
}

export function getPostParticipantCompleteAttachmentUploadXAmzBearerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
      >[0]
      options: Parameters<
        (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParticipantCompleteAttachmentUploadXAmzBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.participant[
        'complete-attachment-upload#X-Amz-Bearer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostParticipantCompleteAttachmentUploadXAmzBearer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
            >[0]
            options: Parameters<
              (typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParticipantCompleteAttachmentUploadXAmzBearerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostParticipantConnectionXAmzBearerMutationKey() {
  return ['participant', '/participant/connection#X-Amz-Bearer', 'POST'] as const
}

export function getPostParticipantConnectionXAmzBearerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['connection#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['connection#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParticipantConnectionXAmzBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.participant['connection#X-Amz-Bearer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostParticipantConnectionXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['connection#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.participant)['connection#X-Amz-Bearer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['connection#X-Amz-Bearer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParticipantConnectionXAmzBearerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostParticipantDisconnectXAmzBearerMutationKey() {
  return ['participant', '/participant/disconnect#X-Amz-Bearer', 'POST'] as const
}

export function getPostParticipantDisconnectXAmzBearerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParticipantDisconnectXAmzBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.participant['disconnect#X-Amz-Bearer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostParticipantDisconnectXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParticipantDisconnectXAmzBearerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostParticipantAttachmentXAmzBearerMutationKey() {
  return ['participant', '/participant/attachment#X-Amz-Bearer', 'POST'] as const
}

export function getPostParticipantAttachmentXAmzBearerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParticipantAttachmentXAmzBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.participant['attachment#X-Amz-Bearer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostParticipantAttachmentXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParticipantAttachmentXAmzBearerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostParticipantTranscriptXAmzBearerMutationKey() {
  return ['participant', '/participant/transcript#X-Amz-Bearer', 'POST'] as const
}

export function getPostParticipantTranscriptXAmzBearerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParticipantTranscriptXAmzBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.participant['transcript#X-Amz-Bearer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostParticipantTranscriptXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParticipantTranscriptXAmzBearerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostParticipantEventXAmzBearerMutationKey() {
  return ['participant', '/participant/event#X-Amz-Bearer', 'POST'] as const
}

export function getPostParticipantEventXAmzBearerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['event#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['event#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParticipantEventXAmzBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.participant['event#X-Amz-Bearer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostParticipantEventXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['event#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.participant)['event#X-Amz-Bearer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['event#X-Amz-Bearer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParticipantEventXAmzBearerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostParticipantMessageXAmzBearerMutationKey() {
  return ['participant', '/participant/message#X-Amz-Bearer', 'POST'] as const
}

export function getPostParticipantMessageXAmzBearerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['message#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.participant)['message#X-Amz-Bearer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[0]
      options: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParticipantMessageXAmzBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.participant['message#X-Amz-Bearer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostParticipantMessageXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['message#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.participant)['message#X-Amz-Bearer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[0]
            options: Parameters<(typeof client.participant)['message#X-Amz-Bearer']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParticipantMessageXAmzBearerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostParticipantStartAttachmentUploadXAmzBearerMutationKey() {
  return ['participant', '/participant/start-attachment-upload#X-Amz-Bearer', 'POST'] as const
}

export function getPostParticipantStartAttachmentUploadXAmzBearerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
      >[0]
      options: Parameters<
        (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParticipantStartAttachmentUploadXAmzBearerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.participant['start-attachment-upload#X-Amz-Bearer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostParticipantStartAttachmentUploadXAmzBearer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
            >[0]
            options: Parameters<
              (typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParticipantStartAttachmentUploadXAmzBearerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
