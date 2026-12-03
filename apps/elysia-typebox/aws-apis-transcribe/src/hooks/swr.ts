import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetTranscribeCreateCallAnalyticsCategoryKey() {
  return ['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory'] as const
}

export function getXAmzTargetTranscribeCreateLanguageModelKey() {
  return ['#X-Amz-Target=Transcribe.CreateLanguageModel'] as const
}

export function getXAmzTargetTranscribeCreateMedicalVocabularyKey() {
  return ['#X-Amz-Target=Transcribe.CreateMedicalVocabulary'] as const
}

export function getXAmzTargetTranscribeCreateVocabularyKey() {
  return ['#X-Amz-Target=Transcribe.CreateVocabulary'] as const
}

export function getXAmzTargetTranscribeCreateVocabularyFilterKey() {
  return ['#X-Amz-Target=Transcribe.CreateVocabularyFilter'] as const
}

export function getXAmzTargetTranscribeDeleteCallAnalyticsCategoryKey() {
  return ['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory'] as const
}

export function getXAmzTargetTranscribeDeleteCallAnalyticsJobKey() {
  return ['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob'] as const
}

export function getXAmzTargetTranscribeDeleteLanguageModelKey() {
  return ['#X-Amz-Target=Transcribe.DeleteLanguageModel'] as const
}

export function getXAmzTargetTranscribeDeleteMedicalTranscriptionJobKey() {
  return ['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob'] as const
}

export function getXAmzTargetTranscribeDeleteMedicalVocabularyKey() {
  return ['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary'] as const
}

export function getXAmzTargetTranscribeDeleteTranscriptionJobKey() {
  return ['#X-Amz-Target=Transcribe.DeleteTranscriptionJob'] as const
}

export function getXAmzTargetTranscribeDeleteVocabularyKey() {
  return ['#X-Amz-Target=Transcribe.DeleteVocabulary'] as const
}

export function getXAmzTargetTranscribeDeleteVocabularyFilterKey() {
  return ['#X-Amz-Target=Transcribe.DeleteVocabularyFilter'] as const
}

export function getXAmzTargetTranscribeDescribeLanguageModelKey() {
  return ['#X-Amz-Target=Transcribe.DescribeLanguageModel'] as const
}

export function getXAmzTargetTranscribeGetCallAnalyticsCategoryKey() {
  return ['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory'] as const
}

export function getXAmzTargetTranscribeGetCallAnalyticsJobKey() {
  return ['#X-Amz-Target=Transcribe.GetCallAnalyticsJob'] as const
}

export function getXAmzTargetTranscribeGetMedicalTranscriptionJobKey() {
  return ['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob'] as const
}

export function getXAmzTargetTranscribeGetMedicalVocabularyKey() {
  return ['#X-Amz-Target=Transcribe.GetMedicalVocabulary'] as const
}

export function getXAmzTargetTranscribeGetTranscriptionJobKey() {
  return ['#X-Amz-Target=Transcribe.GetTranscriptionJob'] as const
}

export function getXAmzTargetTranscribeGetVocabularyKey() {
  return ['#X-Amz-Target=Transcribe.GetVocabulary'] as const
}

export function getXAmzTargetTranscribeGetVocabularyFilterKey() {
  return ['#X-Amz-Target=Transcribe.GetVocabularyFilter'] as const
}

export function getXAmzTargetTranscribeListCallAnalyticsCategoriesKey() {
  return ['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories'] as const
}

export function getXAmzTargetTranscribeListCallAnalyticsJobsKey() {
  return ['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs'] as const
}

export function getXAmzTargetTranscribeListLanguageModelsKey() {
  return ['#X-Amz-Target=Transcribe.ListLanguageModels'] as const
}

export function getXAmzTargetTranscribeListMedicalTranscriptionJobsKey() {
  return ['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs'] as const
}

export function getXAmzTargetTranscribeListMedicalVocabulariesKey() {
  return ['#X-Amz-Target=Transcribe.ListMedicalVocabularies'] as const
}

export function getXAmzTargetTranscribeListTagsForResourceKey() {
  return ['#X-Amz-Target=Transcribe.ListTagsForResource'] as const
}

export function getXAmzTargetTranscribeListTranscriptionJobsKey() {
  return ['#X-Amz-Target=Transcribe.ListTranscriptionJobs'] as const
}

export function getXAmzTargetTranscribeListVocabulariesKey() {
  return ['#X-Amz-Target=Transcribe.ListVocabularies'] as const
}

export function getXAmzTargetTranscribeListVocabularyFiltersKey() {
  return ['#X-Amz-Target=Transcribe.ListVocabularyFilters'] as const
}

export function getXAmzTargetTranscribeStartCallAnalyticsJobKey() {
  return ['#X-Amz-Target=Transcribe.StartCallAnalyticsJob'] as const
}

export function getXAmzTargetTranscribeStartMedicalTranscriptionJobKey() {
  return ['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob'] as const
}

export function getXAmzTargetTranscribeStartTranscriptionJobKey() {
  return ['#X-Amz-Target=Transcribe.StartTranscriptionJob'] as const
}

export function getXAmzTargetTranscribeTagResourceKey() {
  return ['#X-Amz-Target=Transcribe.TagResource'] as const
}

export function getXAmzTargetTranscribeUntagResourceKey() {
  return ['#X-Amz-Target=Transcribe.UntagResource'] as const
}

export function getXAmzTargetTranscribeUpdateCallAnalyticsCategoryKey() {
  return ['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory'] as const
}

export function getXAmzTargetTranscribeUpdateMedicalVocabularyKey() {
  return ['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary'] as const
}

export function getXAmzTargetTranscribeUpdateVocabularyKey() {
  return ['#X-Amz-Target=Transcribe.UpdateVocabulary'] as const
}

export function getXAmzTargetTranscribeUpdateVocabularyFilterKey() {
  return ['#X-Amz-Target=Transcribe.UpdateVocabularyFilter'] as const
}

export function getPostXAmzTargetTranscribeCreateCallAnalyticsCategoryKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory',
    '/#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeCreateCallAnalyticsCategory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeCreateCallAnalyticsCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeCreateLanguageModelKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateLanguageModel',
    '/#X-Amz-Target=Transcribe.CreateLanguageModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeCreateLanguageModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeCreateLanguageModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.CreateLanguageModel'].post(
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

export function getPostXAmzTargetTranscribeCreateMedicalVocabularyKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateMedicalVocabulary',
    '/#X-Amz-Target=Transcribe.CreateMedicalVocabulary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeCreateMedicalVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeCreateMedicalVocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.CreateMedicalVocabulary'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeCreateVocabularyKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateVocabulary',
    '/#X-Amz-Target=Transcribe.CreateVocabulary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeCreateVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeCreateVocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.CreateVocabulary'].post(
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

export function getPostXAmzTargetTranscribeCreateVocabularyFilterKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateVocabularyFilter',
    '/#X-Amz-Target=Transcribe.CreateVocabularyFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeCreateVocabularyFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeCreateVocabularyFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.CreateVocabularyFilter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeDeleteCallAnalyticsCategoryKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory',
    '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDeleteCallAnalyticsCategory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDeleteCallAnalyticsCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeDeleteCallAnalyticsJobKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob',
    '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDeleteCallAnalyticsJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDeleteCallAnalyticsJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeDeleteLanguageModelKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteLanguageModel',
    '/#X-Amz-Target=Transcribe.DeleteLanguageModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDeleteLanguageModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDeleteLanguageModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.DeleteLanguageModel'].post(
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

export function getPostXAmzTargetTranscribeDeleteMedicalTranscriptionJobKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob',
    '/#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDeleteMedicalTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDeleteMedicalTranscriptionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeDeleteMedicalVocabularyKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteMedicalVocabulary',
    '/#X-Amz-Target=Transcribe.DeleteMedicalVocabulary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDeleteMedicalVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDeleteMedicalVocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.DeleteMedicalVocabulary'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeDeleteTranscriptionJobKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
    '/#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDeleteTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDeleteTranscriptionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.DeleteTranscriptionJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeDeleteVocabularyKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteVocabulary',
    '/#X-Amz-Target=Transcribe.DeleteVocabulary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDeleteVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDeleteVocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.DeleteVocabulary'].post(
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

export function getPostXAmzTargetTranscribeDeleteVocabularyFilterKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteVocabularyFilter',
    '/#X-Amz-Target=Transcribe.DeleteVocabularyFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDeleteVocabularyFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDeleteVocabularyFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.DeleteVocabularyFilter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeDescribeLanguageModelKey() {
  return [
    '#X-Amz-Target=Transcribe.DescribeLanguageModel',
    '/#X-Amz-Target=Transcribe.DescribeLanguageModel',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeDescribeLanguageModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeDescribeLanguageModelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.DescribeLanguageModel'].post(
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

export function getPostXAmzTargetTranscribeGetCallAnalyticsCategoryKey() {
  return [
    '#X-Amz-Target=Transcribe.GetCallAnalyticsCategory',
    '/#X-Amz-Target=Transcribe.GetCallAnalyticsCategory',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeGetCallAnalyticsCategory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeGetCallAnalyticsCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.GetCallAnalyticsCategory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeGetCallAnalyticsJobKey() {
  return [
    '#X-Amz-Target=Transcribe.GetCallAnalyticsJob',
    '/#X-Amz-Target=Transcribe.GetCallAnalyticsJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeGetCallAnalyticsJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeGetCallAnalyticsJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.GetCallAnalyticsJob'].post(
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

export function getPostXAmzTargetTranscribeGetMedicalTranscriptionJobKey() {
  return [
    '#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob',
    '/#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeGetMedicalTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeGetMedicalTranscriptionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeGetMedicalVocabularyKey() {
  return [
    '#X-Amz-Target=Transcribe.GetMedicalVocabulary',
    '/#X-Amz-Target=Transcribe.GetMedicalVocabulary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeGetMedicalVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeGetMedicalVocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.GetMedicalVocabulary'].post(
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

export function getPostXAmzTargetTranscribeGetTranscriptionJobKey() {
  return [
    '#X-Amz-Target=Transcribe.GetTranscriptionJob',
    '/#X-Amz-Target=Transcribe.GetTranscriptionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeGetTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeGetTranscriptionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.GetTranscriptionJob'].post(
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

export function getPostXAmzTargetTranscribeGetVocabularyKey() {
  return [
    '#X-Amz-Target=Transcribe.GetVocabulary',
    '/#X-Amz-Target=Transcribe.GetVocabulary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeGetVocabulary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeGetVocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.GetVocabulary'].post(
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

export function getPostXAmzTargetTranscribeGetVocabularyFilterKey() {
  return [
    '#X-Amz-Target=Transcribe.GetVocabularyFilter',
    '/#X-Amz-Target=Transcribe.GetVocabularyFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeGetVocabularyFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeGetVocabularyFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.GetVocabularyFilter'].post(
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

export function getPostXAmzTargetTranscribeListCallAnalyticsCategoriesKey() {
  return [
    '#X-Amz-Target=Transcribe.ListCallAnalyticsCategories',
    '/#X-Amz-Target=Transcribe.ListCallAnalyticsCategories',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListCallAnalyticsCategories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListCallAnalyticsCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.ListCallAnalyticsCategories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeListCallAnalyticsJobsKey() {
  return [
    '#X-Amz-Target=Transcribe.ListCallAnalyticsJobs',
    '/#X-Amz-Target=Transcribe.ListCallAnalyticsJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListCallAnalyticsJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListCallAnalyticsJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs'].post(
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

export function getPostXAmzTargetTranscribeListLanguageModelsKey() {
  return [
    '#X-Amz-Target=Transcribe.ListLanguageModels',
    '/#X-Amz-Target=Transcribe.ListLanguageModels',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListLanguageModels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListLanguageModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.ListLanguageModels'].post(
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

export function getPostXAmzTargetTranscribeListMedicalTranscriptionJobsKey() {
  return [
    '#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs',
    '/#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListMedicalTranscriptionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListMedicalTranscriptionJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeListMedicalVocabulariesKey() {
  return [
    '#X-Amz-Target=Transcribe.ListMedicalVocabularies',
    '/#X-Amz-Target=Transcribe.ListMedicalVocabularies',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListMedicalVocabularies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListMedicalVocabulariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.ListMedicalVocabularies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeListTagsForResourceKey() {
  return [
    '#X-Amz-Target=Transcribe.ListTagsForResource',
    '/#X-Amz-Target=Transcribe.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.ListTagsForResource'].post(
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

export function getPostXAmzTargetTranscribeListTranscriptionJobsKey() {
  return [
    '#X-Amz-Target=Transcribe.ListTranscriptionJobs',
    '/#X-Amz-Target=Transcribe.ListTranscriptionJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListTranscriptionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListTranscriptionJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.ListTranscriptionJobs'].post(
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

export function getPostXAmzTargetTranscribeListVocabulariesKey() {
  return [
    '#X-Amz-Target=Transcribe.ListVocabularies',
    '/#X-Amz-Target=Transcribe.ListVocabularies',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListVocabularies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListVocabulariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.ListVocabularies'].post(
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

export function getPostXAmzTargetTranscribeListVocabularyFiltersKey() {
  return [
    '#X-Amz-Target=Transcribe.ListVocabularyFilters',
    '/#X-Amz-Target=Transcribe.ListVocabularyFilters',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeListVocabularyFilters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeListVocabularyFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.ListVocabularyFilters'].post(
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

export function getPostXAmzTargetTranscribeStartCallAnalyticsJobKey() {
  return [
    '#X-Amz-Target=Transcribe.StartCallAnalyticsJob',
    '/#X-Amz-Target=Transcribe.StartCallAnalyticsJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeStartCallAnalyticsJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeStartCallAnalyticsJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.StartCallAnalyticsJob'].post(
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

export function getPostXAmzTargetTranscribeStartMedicalTranscriptionJobKey() {
  return [
    '#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob',
    '/#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeStartMedicalTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeStartMedicalTranscriptionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeStartTranscriptionJobKey() {
  return [
    '#X-Amz-Target=Transcribe.StartTranscriptionJob',
    '/#X-Amz-Target=Transcribe.StartTranscriptionJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeStartTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeStartTranscriptionJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.StartTranscriptionJob'].post(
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

export function getPostXAmzTargetTranscribeTagResourceKey() {
  return [
    '#X-Amz-Target=Transcribe.TagResource',
    '/#X-Amz-Target=Transcribe.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.TagResource'].post(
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

export function getPostXAmzTargetTranscribeUntagResourceKey() {
  return [
    '#X-Amz-Target=Transcribe.UntagResource',
    '/#X-Amz-Target=Transcribe.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.UntagResource'].post(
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

export function getPostXAmzTargetTranscribeUpdateCallAnalyticsCategoryKey() {
  return [
    '#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory',
    '/#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeUpdateCallAnalyticsCategory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeUpdateCallAnalyticsCategoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeUpdateMedicalVocabularyKey() {
  return [
    '#X-Amz-Target=Transcribe.UpdateMedicalVocabulary',
    '/#X-Amz-Target=Transcribe.UpdateMedicalVocabulary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeUpdateMedicalVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeUpdateMedicalVocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.UpdateMedicalVocabulary'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTranscribeUpdateVocabularyKey() {
  return [
    '#X-Amz-Target=Transcribe.UpdateVocabulary',
    '/#X-Amz-Target=Transcribe.UpdateVocabulary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeUpdateVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeUpdateVocabularyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Transcribe.UpdateVocabulary'].post(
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

export function getPostXAmzTargetTranscribeUpdateVocabularyFilterKey() {
  return [
    '#X-Amz-Target=Transcribe.UpdateVocabularyFilter',
    '/#X-Amz-Target=Transcribe.UpdateVocabularyFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetTranscribeUpdateVocabularyFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTranscribeUpdateVocabularyFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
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
              (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Transcribe.UpdateVocabularyFilter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
