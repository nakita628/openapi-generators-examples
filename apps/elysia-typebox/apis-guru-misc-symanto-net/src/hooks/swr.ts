import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostCommunicationKey() {
  return ['communication', '/communication', 'POST'] as const
}

export function usePostCommunication<
  TError = Exclude<Awaited<ReturnType<typeof client.communication.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.communication.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.communication.post>[0]
      options?: Parameters<typeof client.communication.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommunicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.communication.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.communication.post>[0]
        options?: Parameters<typeof client.communication.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.communication.post>[0]
            options?: Parameters<typeof client.communication.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.communication.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEkmanEmotionKey() {
  return ['ekman-emotion', '/ekman-emotion', 'POST'] as const
}

export function usePostEkmanEmotion<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ekman-emotion']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['ekman-emotion']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['ekman-emotion']['post']>[0]
      options?: Parameters<(typeof client)['ekman-emotion']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEkmanEmotionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['ekman-emotion']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['ekman-emotion']['post']>[0]
        options?: Parameters<(typeof client)['ekman-emotion']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['ekman-emotion']['post']>[0]
            options?: Parameters<(typeof client)['ekman-emotion']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['ekman-emotion'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmotionKey() {
  return ['emotion', '/emotion', 'POST'] as const
}

export function usePostEmotion<
  TError = Exclude<Awaited<ReturnType<typeof client.emotion.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.emotion.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.emotion.post>[0]
      options?: Parameters<typeof client.emotion.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmotionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.emotion.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.emotion.post>[0]
        options?: Parameters<typeof client.emotion.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.emotion.post>[0]
            options?: Parameters<typeof client.emotion.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.emotion.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLanguageDetectionKey() {
  return ['language-detection', '/language-detection', 'POST'] as const
}

export function usePostLanguageDetection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['language-detection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['language-detection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['language-detection']['post']>[0]
      options?: Parameters<(typeof client)['language-detection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLanguageDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['language-detection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['language-detection']['post']>[0]
        options?: Parameters<(typeof client)['language-detection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['language-detection']['post']>[0]
            options?: Parameters<(typeof client)['language-detection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['language-detection'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPersonalityKey() {
  return ['personality', '/personality', 'POST'] as const
}

export function usePostPersonality<
  TError = Exclude<Awaited<ReturnType<typeof client.personality.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.personality.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.personality.post>[0]
      options?: Parameters<typeof client.personality.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPersonalityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.personality.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.personality.post>[0]
        options?: Parameters<typeof client.personality.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.personality.post>[0]
            options?: Parameters<typeof client.personality.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.personality.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSentimentKey() {
  return ['sentiment', '/sentiment', 'POST'] as const
}

export function usePostSentiment<
  TError = Exclude<Awaited<ReturnType<typeof client.sentiment.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sentiment.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sentiment.post>[0]
      options?: Parameters<typeof client.sentiment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSentimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sentiment.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sentiment.post>[0]
        options?: Parameters<typeof client.sentiment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sentiment.post>[0]
            options?: Parameters<typeof client.sentiment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sentiment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTopicSentimentKey() {
  return ['topic-sentiment', '/topic-sentiment', 'POST'] as const
}

export function usePostTopicSentiment<
  TError = Exclude<Awaited<ReturnType<(typeof client)['topic-sentiment']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['topic-sentiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['topic-sentiment']['post']>[0]
      options?: Parameters<(typeof client)['topic-sentiment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTopicSentimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['topic-sentiment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['topic-sentiment']['post']>[0]
        options?: Parameters<(typeof client)['topic-sentiment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['topic-sentiment']['post']>[0]
            options?: Parameters<(typeof client)['topic-sentiment']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['topic-sentiment'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
