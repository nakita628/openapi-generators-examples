import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getPostV1beta1DocumentsAnalyzeEntitiesMutationKey() {
  return ['v1beta1', '/v1beta1/documents:analyzeEntities', 'POST'] as const
}

export function getPostV1beta1DocumentsAnalyzeEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeEntities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeEntities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1DocumentsAnalyzeEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['documents:analyzeEntities'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1DocumentsAnalyzeEntities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeEntities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeEntities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['documents:analyzeEntities']['post']>[1]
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
    const mutationDefaults = getPostV1beta1DocumentsAnalyzeEntitiesMutationOptions<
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

export function getPostV1beta1DocumentsAnalyzeSentimentMutationKey() {
  return ['v1beta1', '/v1beta1/documents:analyzeSentiment', 'POST'] as const
}

export function getPostV1beta1DocumentsAnalyzeSentimentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1DocumentsAnalyzeSentimentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['documents:analyzeSentiment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1DocumentsAnalyzeSentiment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['documents:analyzeSentiment']['post']>[1]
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
    const mutationDefaults = getPostV1beta1DocumentsAnalyzeSentimentMutationOptions<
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

export function getPostV1beta1DocumentsAnalyzeSyntaxMutationKey() {
  return ['v1beta1', '/v1beta1/documents:analyzeSyntax', 'POST'] as const
}

export function getPostV1beta1DocumentsAnalyzeSyntaxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1DocumentsAnalyzeSyntaxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['documents:analyzeSyntax'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1DocumentsAnalyzeSyntax<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['documents:analyzeSyntax']['post']>[1]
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
    const mutationDefaults = getPostV1beta1DocumentsAnalyzeSyntaxMutationOptions<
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

export function getPostV1beta1DocumentsAnnotateTextMutationKey() {
  return ['v1beta1', '/v1beta1/documents:annotateText', 'POST'] as const
}

export function getPostV1beta1DocumentsAnnotateTextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:annotateText']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['documents:annotateText']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1DocumentsAnnotateTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['documents:annotateText'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1beta1DocumentsAnnotateText<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['documents:annotateText']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1)['documents:annotateText']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['documents:annotateText']['post']>[1]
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
    const mutationDefaults = getPostV1beta1DocumentsAnnotateTextMutationOptions<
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
