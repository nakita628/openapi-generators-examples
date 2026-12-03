import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostParticipantCompleteAttachmentUploadXAmzBearer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.participant)['complete-attachment-upload#X-Amz-Bearer']['post']>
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParticipantCompleteAttachmentUploadXAmzBearerMutationOptions<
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

export function createPostParticipantConnectionXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['connection#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParticipantConnectionXAmzBearerMutationOptions<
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

export function createPostParticipantDisconnectXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['disconnect#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParticipantDisconnectXAmzBearerMutationOptions<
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

export function createPostParticipantAttachmentXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['attachment#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParticipantAttachmentXAmzBearerMutationOptions<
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

export function createPostParticipantTranscriptXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['transcript#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParticipantTranscriptXAmzBearerMutationOptions<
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

export function createPostParticipantEventXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['event#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParticipantEventXAmzBearerMutationOptions<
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

export function createPostParticipantMessageXAmzBearer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.participant)['message#X-Amz-Bearer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParticipantMessageXAmzBearerMutationOptions<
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

export function createPostParticipantStartAttachmentUploadXAmzBearer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.participant)['start-attachment-upload#X-Amz-Bearer']['post']>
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostParticipantStartAttachmentUploadXAmzBearerMutationOptions<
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
