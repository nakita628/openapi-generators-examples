import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function get_10Key() {
  return ['1.0'] as const
}

export function getPost10AdultContentDetectionJsonMutationKey() {
  return ['1.0', '/1.0/AdultContentDetection.json', 'POST'] as const
}

export function getPost10AdultContentDetectionJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['AdultContentDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['AdultContentDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10AdultContentDetectionJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['AdultContentDetection.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10AdultContentDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['AdultContentDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['AdultContentDetection.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[1]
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
    const mutationDefaults = getPost10AdultContentDetectionJsonMutationOptions<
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

export function getPost10CommercialDetectionJsonMutationKey() {
  return ['1.0', '/1.0/CommercialDetection.json', 'POST'] as const
}

export function getPost10CommercialDetectionJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['CommercialDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['CommercialDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10CommercialDetectionJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['CommercialDetection.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10CommercialDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['CommercialDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['CommercialDetection.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[1]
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
    const mutationDefaults = getPost10CommercialDetectionJsonMutationOptions<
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

export function getPost10DocumentSimilarityJsonMutationKey() {
  return ['1.0', '/1.0/DocumentSimilarity.json', 'POST'] as const
}

export function getPost10DocumentSimilarityJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['DocumentSimilarity.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['DocumentSimilarity.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10DocumentSimilarityJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['DocumentSimilarity.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10DocumentSimilarityJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['DocumentSimilarity.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['DocumentSimilarity.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[1]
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
    const mutationDefaults = getPost10DocumentSimilarityJsonMutationOptions<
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

export function getPost10EducationalDetectionJsonMutationKey() {
  return ['1.0', '/1.0/EducationalDetection.json', 'POST'] as const
}

export function getPost10EducationalDetectionJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['EducationalDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['EducationalDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10EducationalDetectionJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['EducationalDetection.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10EducationalDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['EducationalDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['EducationalDetection.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[1]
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
    const mutationDefaults = getPost10EducationalDetectionJsonMutationOptions<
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

export function getPost10GenderDetectionJsonMutationKey() {
  return ['1.0', '/1.0/GenderDetection.json', 'POST'] as const
}

export function getPost10GenderDetectionJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['GenderDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['GenderDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10GenderDetectionJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['GenderDetection.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10GenderDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['GenderDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['GenderDetection.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[1]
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
    const mutationDefaults = getPost10GenderDetectionJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost10KeywordExtractionJsonMutationKey() {
  return ['1.0', '/1.0/KeywordExtraction.json', 'POST'] as const
}

export function getPost10KeywordExtractionJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['KeywordExtraction.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['KeywordExtraction.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10KeywordExtractionJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['KeywordExtraction.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10KeywordExtractionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['KeywordExtraction.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['KeywordExtraction.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[1]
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
    const mutationDefaults = getPost10KeywordExtractionJsonMutationOptions<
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

export function getPost10LanguageDetectionJsonMutationKey() {
  return ['1.0', '/1.0/LanguageDetection.json', 'POST'] as const
}

export function getPost10LanguageDetectionJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['LanguageDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['LanguageDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10LanguageDetectionJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['LanguageDetection.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10LanguageDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['LanguageDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['LanguageDetection.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[1]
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
    const mutationDefaults = getPost10LanguageDetectionJsonMutationOptions<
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

export function getPost10ReadabilityAssessmentJsonMutationKey() {
  return ['1.0', '/1.0/ReadabilityAssessment.json', 'POST'] as const
}

export function getPost10ReadabilityAssessmentJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10ReadabilityAssessmentJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['ReadabilityAssessment.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10ReadabilityAssessmentJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[1]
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
    const mutationDefaults = getPost10ReadabilityAssessmentJsonMutationOptions<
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

export function getPost10SentimentAnalysisJsonMutationKey() {
  return ['1.0', '/1.0/SentimentAnalysis.json', 'POST'] as const
}

export function getPost10SentimentAnalysisJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SentimentAnalysis.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['SentimentAnalysis.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10SentimentAnalysisJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['SentimentAnalysis.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10SentimentAnalysisJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SentimentAnalysis.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['SentimentAnalysis.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[1]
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
    const mutationDefaults = getPost10SentimentAnalysisJsonMutationOptions<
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

export function getPost10SpamDetectionJsonMutationKey() {
  return ['1.0', '/1.0/SpamDetection.json', 'POST'] as const
}

export function getPost10SpamDetectionJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SpamDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['SpamDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10SpamDetectionJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['SpamDetection.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10SpamDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SpamDetection.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['SpamDetection.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[1]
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
    const mutationDefaults = getPost10SpamDetectionJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost10SubjectivityAnalysisJsonMutationKey() {
  return ['1.0', '/1.0/SubjectivityAnalysis.json', 'POST'] as const
}

export function getPost10SubjectivityAnalysisJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10SubjectivityAnalysisJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['SubjectivityAnalysis.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10SubjectivityAnalysisJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[1]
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
    const mutationDefaults = getPost10SubjectivityAnalysisJsonMutationOptions<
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

export function getPost10TextExtractionJsonMutationKey() {
  return ['1.0', '/1.0/TextExtraction.json', 'POST'] as const
}

export function getPost10TextExtractionJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TextExtraction.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['TextExtraction.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10TextExtractionJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['TextExtraction.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10TextExtractionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TextExtraction.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['TextExtraction.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[1]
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
    const mutationDefaults = getPost10TextExtractionJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost10TopicClassificationJsonMutationKey() {
  return ['1.0', '/1.0/TopicClassification.json', 'POST'] as const
}

export function getPost10TopicClassificationJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TopicClassification.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['TopicClassification.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10TopicClassificationJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['TopicClassification.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost10TopicClassificationJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TopicClassification.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['TopicClassification.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[1]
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
    const mutationDefaults = getPost10TopicClassificationJsonMutationOptions<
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

export function getPost10TwitterSentimentAnalysisJsonMutationKey() {
  return ['1.0', '/1.0/TwitterSentimentAnalysis.json', 'POST'] as const
}

export function getPost10TwitterSentimentAnalysisJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost10TwitterSentimentAnalysisJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1.0']['TwitterSentimentAnalysis.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPost10TwitterSentimentAnalysisJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[1]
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
    const mutationDefaults = getPost10TwitterSentimentAnalysisJsonMutationOptions<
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
