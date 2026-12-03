import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_10Key() {
  return ['1.0'] as const
}

export function getPost10AdultContentDetectionJsonKey() {
  return ['1.0', '/1.0/AdultContentDetection.json', 'POST'] as const
}

export function usePost10AdultContentDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['AdultContentDetection.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['AdultContentDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10AdultContentDetectionJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['AdultContentDetection.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['AdultContentDetection.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['AdultContentDetection.json'].post(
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

export function getPost10CommercialDetectionJsonKey() {
  return ['1.0', '/1.0/CommercialDetection.json', 'POST'] as const
}

export function usePost10CommercialDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['CommercialDetection.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['CommercialDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10CommercialDetectionJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['CommercialDetection.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['CommercialDetection.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['CommercialDetection.json'].post(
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

export function getPost10DocumentSimilarityJsonKey() {
  return ['1.0', '/1.0/DocumentSimilarity.json', 'POST'] as const
}

export function usePost10DocumentSimilarityJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['DocumentSimilarity.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['DocumentSimilarity.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10DocumentSimilarityJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['DocumentSimilarity.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['DocumentSimilarity.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['DocumentSimilarity.json'].post(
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

export function getPost10EducationalDetectionJsonKey() {
  return ['1.0', '/1.0/EducationalDetection.json', 'POST'] as const
}

export function usePost10EducationalDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['EducationalDetection.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['EducationalDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10EducationalDetectionJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['EducationalDetection.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['EducationalDetection.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['EducationalDetection.json'].post(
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

export function getPost10GenderDetectionJsonKey() {
  return ['1.0', '/1.0/GenderDetection.json', 'POST'] as const
}

export function usePost10GenderDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['GenderDetection.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['GenderDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10GenderDetectionJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['GenderDetection.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['GenderDetection.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['GenderDetection.json'].post(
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

export function getPost10KeywordExtractionJsonKey() {
  return ['1.0', '/1.0/KeywordExtraction.json', 'POST'] as const
}

export function usePost10KeywordExtractionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['KeywordExtraction.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['KeywordExtraction.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10KeywordExtractionJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['KeywordExtraction.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['KeywordExtraction.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['KeywordExtraction.json'].post(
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

export function getPost10LanguageDetectionJsonKey() {
  return ['1.0', '/1.0/LanguageDetection.json', 'POST'] as const
}

export function usePost10LanguageDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['LanguageDetection.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['LanguageDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10LanguageDetectionJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['LanguageDetection.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['LanguageDetection.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['LanguageDetection.json'].post(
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

export function getPost10ReadabilityAssessmentJsonKey() {
  return ['1.0', '/1.0/ReadabilityAssessment.json', 'POST'] as const
}

export function usePost10ReadabilityAssessmentJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10ReadabilityAssessmentJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['ReadabilityAssessment.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['ReadabilityAssessment.json'].post(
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

export function getPost10SentimentAnalysisJsonKey() {
  return ['1.0', '/1.0/SentimentAnalysis.json', 'POST'] as const
}

export function usePost10SentimentAnalysisJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SentimentAnalysis.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['SentimentAnalysis.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10SentimentAnalysisJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['SentimentAnalysis.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['SentimentAnalysis.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['SentimentAnalysis.json'].post(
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

export function getPost10SpamDetectionJsonKey() {
  return ['1.0', '/1.0/SpamDetection.json', 'POST'] as const
}

export function usePost10SpamDetectionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SpamDetection.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['SpamDetection.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10SpamDetectionJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['SpamDetection.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['SpamDetection.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['SpamDetection.json'].post(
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

export function getPost10SubjectivityAnalysisJsonKey() {
  return ['1.0', '/1.0/SubjectivityAnalysis.json', 'POST'] as const
}

export function usePost10SubjectivityAnalysisJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10SubjectivityAnalysisJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['SubjectivityAnalysis.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['SubjectivityAnalysis.json'].post(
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

export function getPost10TextExtractionJsonKey() {
  return ['1.0', '/1.0/TextExtraction.json', 'POST'] as const
}

export function usePost10TextExtractionJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TextExtraction.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['TextExtraction.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10TextExtractionJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['TextExtraction.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['TextExtraction.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['TextExtraction.json'].post(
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

export function getPost10TopicClassificationJsonKey() {
  return ['1.0', '/1.0/TopicClassification.json', 'POST'] as const
}

export function usePost10TopicClassificationJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TopicClassification.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['TopicClassification.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10TopicClassificationJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['TopicClassification.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['TopicClassification.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['TopicClassification.json'].post(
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

export function getPost10TwitterSentimentAnalysisJsonKey() {
  return ['1.0', '/1.0/TwitterSentimentAnalysis.json', 'POST'] as const
}

export function usePost10TwitterSentimentAnalysisJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[0]
      options?: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost10TwitterSentimentAnalysisJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[0]
        options?: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[0]
            options?: Parameters<(typeof client)['1.0']['TwitterSentimentAnalysis.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1.0']['TwitterSentimentAnalysis.json'].post(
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
