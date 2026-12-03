import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCommunicationKey() {
  return ['communication'] as const
}

export function getEkmanEmotionKey() {
  return ['ekman-emotion'] as const
}

export function getEmotionKey() {
  return ['emotion'] as const
}

export function getLanguageDetectionKey() {
  return ['language-detection'] as const
}

export function getPersonalityKey() {
  return ['personality'] as const
}

export function getSentimentKey() {
  return ['sentiment'] as const
}

export function getTopicSentimentKey() {
  return ['topic-sentiment'] as const
}

export function getPostCommunicationMutationKey() {
  return ['communication', '/communication', 'POST'] as const
}

export function getPostCommunicationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.communication.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.communication.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.communication.post>[0]
      options?: Parameters<typeof client.communication.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommunicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.communication.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCommunication<
  TError = Exclude<Awaited<ReturnType<typeof client.communication.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.communication.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.communication.post>[0]
            options?: Parameters<typeof client.communication.post>[1]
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
    const mutationDefaults = getPostCommunicationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEkmanEmotionMutationKey() {
  return ['ekman-emotion', '/ekman-emotion', 'POST'] as const
}

export function getPostEkmanEmotionMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ekman-emotion']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['ekman-emotion']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['ekman-emotion']['post']>[0]
      options?: Parameters<(typeof client)['ekman-emotion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEkmanEmotionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ekman-emotion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEkmanEmotion<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ekman-emotion']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['ekman-emotion']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['ekman-emotion']['post']>[0]
            options?: Parameters<(typeof client)['ekman-emotion']['post']>[1]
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
    const mutationDefaults = getPostEkmanEmotionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEmotionMutationKey() {
  return ['emotion', '/emotion', 'POST'] as const
}

export function getPostEmotionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.emotion.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.emotion.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.emotion.post>[0]
      options?: Parameters<typeof client.emotion.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmotionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emotion.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEmotion<
  TError = Exclude<Awaited<ReturnType<typeof client.emotion.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.emotion.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.emotion.post>[0]
            options?: Parameters<typeof client.emotion.post>[1]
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
    const mutationDefaults = getPostEmotionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLanguageDetectionMutationKey() {
  return ['language-detection', '/language-detection', 'POST'] as const
}

export function getPostLanguageDetectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['language-detection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['language-detection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['language-detection']['post']>[0]
      options?: Parameters<(typeof client)['language-detection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLanguageDetectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['language-detection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLanguageDetection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['language-detection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['language-detection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['language-detection']['post']>[0]
            options?: Parameters<(typeof client)['language-detection']['post']>[1]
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
    const mutationDefaults = getPostLanguageDetectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPersonalityMutationKey() {
  return ['personality', '/personality', 'POST'] as const
}

export function getPostPersonalityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.personality.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.personality.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.personality.post>[0]
      options?: Parameters<typeof client.personality.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPersonalityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.personality.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPersonality<
  TError = Exclude<Awaited<ReturnType<typeof client.personality.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.personality.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.personality.post>[0]
            options?: Parameters<typeof client.personality.post>[1]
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
    const mutationDefaults = getPostPersonalityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSentimentMutationKey() {
  return ['sentiment', '/sentiment', 'POST'] as const
}

export function getPostSentimentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sentiment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sentiment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sentiment.post>[0]
      options?: Parameters<typeof client.sentiment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSentimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sentiment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSentiment<
  TError = Exclude<Awaited<ReturnType<typeof client.sentiment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sentiment.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sentiment.post>[0]
            options?: Parameters<typeof client.sentiment.post>[1]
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
    const mutationDefaults = getPostSentimentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTopicSentimentMutationKey() {
  return ['topic-sentiment', '/topic-sentiment', 'POST'] as const
}

export function getPostTopicSentimentMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['topic-sentiment']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['topic-sentiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['topic-sentiment']['post']>[0]
      options?: Parameters<(typeof client)['topic-sentiment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTopicSentimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['topic-sentiment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTopicSentiment<
  TError = Exclude<Awaited<ReturnType<(typeof client)['topic-sentiment']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['topic-sentiment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['topic-sentiment']['post']>[0]
            options?: Parameters<(typeof client)['topic-sentiment']['post']>[1]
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
    const mutationDefaults = getPostTopicSentimentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
