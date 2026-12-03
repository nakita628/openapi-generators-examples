import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getPostV1beta1DocumentsAnalyzeEntitiesKey() {
  return ['v1beta1', '/v1beta1/documents:analyzeEntities', 'POST'] as const
}

export function usePostV1beta1DocumentsAnalyzeEntities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeEntities']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeEntities']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1DocumentsAnalyzeEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeEntities']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[0]
        options?: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1['documents:analyzeEntities'].post(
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

export function getPostV1beta1DocumentsAnalyzeSentimentKey() {
  return ['v1beta1', '/v1beta1/documents:analyzeSentiment', 'POST'] as const
}

export function usePostV1beta1DocumentsAnalyzeSentiment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1DocumentsAnalyzeSentimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[0]
        options?: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1['documents:analyzeSentiment'].post(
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

export function getPostV1beta1DocumentsAnalyzeSyntaxKey() {
  return ['v1beta1', '/v1beta1/documents:analyzeSyntax', 'POST'] as const
}

export function usePostV1beta1DocumentsAnalyzeSyntax<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1DocumentsAnalyzeSyntaxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[0]
        options?: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1['documents:analyzeSyntax'].post(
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

export function getPostV1beta1DocumentsAnnotateTextKey() {
  return ['v1beta1', '/v1beta1/documents:annotateText', 'POST'] as const
}

export function usePostV1beta1DocumentsAnnotateText<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:annotateText']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['documents:annotateText']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta1DocumentsAnnotateTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1beta1)['documents:annotateText']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[0]
        options?: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta1['documents:annotateText'].post(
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
