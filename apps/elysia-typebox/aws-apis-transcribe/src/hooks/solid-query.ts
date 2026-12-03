import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetTranscribeCreateCallAnalyticsCategoryMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory',
    '/#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeCreateCallAnalyticsCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeCreateCallAnalyticsCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeCreateCallAnalyticsCategory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeCreateCallAnalyticsCategoryMutationOptions<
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

export function getPostXAmzTargetTranscribeCreateLanguageModelMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateLanguageModel',
    '/#X-Amz-Target=Transcribe.CreateLanguageModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeCreateLanguageModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeCreateLanguageModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.CreateLanguageModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeCreateLanguageModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateLanguageModel']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeCreateLanguageModelMutationOptions<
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

export function getPostXAmzTargetTranscribeCreateMedicalVocabularyMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateMedicalVocabulary',
    '/#X-Amz-Target=Transcribe.CreateMedicalVocabulary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeCreateMedicalVocabularyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeCreateMedicalVocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.CreateMedicalVocabulary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeCreateMedicalVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateMedicalVocabulary']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeCreateMedicalVocabularyMutationOptions<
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

export function getPostXAmzTargetTranscribeCreateVocabularyMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateVocabulary',
    '/#X-Amz-Target=Transcribe.CreateVocabulary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeCreateVocabularyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeCreateVocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.CreateVocabulary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeCreateVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateVocabulary']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeCreateVocabularyMutationOptions<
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

export function getPostXAmzTargetTranscribeCreateVocabularyFilterMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.CreateVocabularyFilter',
    '/#X-Amz-Target=Transcribe.CreateVocabularyFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeCreateVocabularyFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeCreateVocabularyFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.CreateVocabularyFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeCreateVocabularyFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.CreateVocabularyFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeCreateVocabularyFilterMutationOptions<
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

export function getPostXAmzTargetTranscribeDeleteCallAnalyticsCategoryMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory',
    '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDeleteCallAnalyticsCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDeleteCallAnalyticsCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDeleteCallAnalyticsCategory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeDeleteCallAnalyticsCategoryMutationOptions<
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

export function getPostXAmzTargetTranscribeDeleteCallAnalyticsJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob',
    '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDeleteCallAnalyticsJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDeleteCallAnalyticsJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDeleteCallAnalyticsJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeDeleteCallAnalyticsJobMutationOptions<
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

export function getPostXAmzTargetTranscribeDeleteLanguageModelMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteLanguageModel',
    '/#X-Amz-Target=Transcribe.DeleteLanguageModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDeleteLanguageModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDeleteLanguageModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.DeleteLanguageModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDeleteLanguageModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteLanguageModel']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeDeleteLanguageModelMutationOptions<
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

export function getPostXAmzTargetTranscribeDeleteMedicalTranscriptionJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob',
    '/#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDeleteMedicalTranscriptionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDeleteMedicalTranscriptionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDeleteMedicalTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob']['post']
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
    const mutationDefaults =
      getPostXAmzTargetTranscribeDeleteMedicalTranscriptionJobMutationOptions<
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

export function getPostXAmzTargetTranscribeDeleteMedicalVocabularyMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteMedicalVocabulary',
    '/#X-Amz-Target=Transcribe.DeleteMedicalVocabulary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDeleteMedicalVocabularyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDeleteMedicalVocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDeleteMedicalVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteMedicalVocabulary']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeDeleteMedicalVocabularyMutationOptions<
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

export function getPostXAmzTargetTranscribeDeleteTranscriptionJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
    '/#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDeleteTranscriptionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDeleteTranscriptionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.DeleteTranscriptionJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDeleteTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteTranscriptionJob']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeDeleteTranscriptionJobMutationOptions<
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

export function getPostXAmzTargetTranscribeDeleteVocabularyMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteVocabulary',
    '/#X-Amz-Target=Transcribe.DeleteVocabulary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDeleteVocabularyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDeleteVocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.DeleteVocabulary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDeleteVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabulary']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeDeleteVocabularyMutationOptions<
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

export function getPostXAmzTargetTranscribeDeleteVocabularyFilterMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DeleteVocabularyFilter',
    '/#X-Amz-Target=Transcribe.DeleteVocabularyFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDeleteVocabularyFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDeleteVocabularyFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.DeleteVocabularyFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDeleteVocabularyFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DeleteVocabularyFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeDeleteVocabularyFilterMutationOptions<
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

export function getPostXAmzTargetTranscribeDescribeLanguageModelMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.DescribeLanguageModel',
    '/#X-Amz-Target=Transcribe.DescribeLanguageModel',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeDescribeLanguageModelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeDescribeLanguageModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.DescribeLanguageModel'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeDescribeLanguageModel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.DescribeLanguageModel']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeDescribeLanguageModelMutationOptions<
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

export function getPostXAmzTargetTranscribeGetCallAnalyticsCategoryMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.GetCallAnalyticsCategory',
    '/#X-Amz-Target=Transcribe.GetCallAnalyticsCategory',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeGetCallAnalyticsCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeGetCallAnalyticsCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.GetCallAnalyticsCategory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeGetCallAnalyticsCategory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsCategory']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeGetCallAnalyticsCategoryMutationOptions<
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

export function getPostXAmzTargetTranscribeGetCallAnalyticsJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.GetCallAnalyticsJob',
    '/#X-Amz-Target=Transcribe.GetCallAnalyticsJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeGetCallAnalyticsJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeGetCallAnalyticsJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.GetCallAnalyticsJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeGetCallAnalyticsJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetCallAnalyticsJob']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeGetCallAnalyticsJobMutationOptions<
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

export function getPostXAmzTargetTranscribeGetMedicalTranscriptionJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob',
    '/#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeGetMedicalTranscriptionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeGetMedicalTranscriptionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeGetMedicalTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeGetMedicalTranscriptionJobMutationOptions<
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

export function getPostXAmzTargetTranscribeGetMedicalVocabularyMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.GetMedicalVocabulary',
    '/#X-Amz-Target=Transcribe.GetMedicalVocabulary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeGetMedicalVocabularyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeGetMedicalVocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.GetMedicalVocabulary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeGetMedicalVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetMedicalVocabulary']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeGetMedicalVocabularyMutationOptions<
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

export function getPostXAmzTargetTranscribeGetTranscriptionJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.GetTranscriptionJob',
    '/#X-Amz-Target=Transcribe.GetTranscriptionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeGetTranscriptionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeGetTranscriptionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.GetTranscriptionJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeGetTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetTranscriptionJob']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeGetTranscriptionJobMutationOptions<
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

export function getPostXAmzTargetTranscribeGetVocabularyMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.GetVocabulary',
    '/#X-Amz-Target=Transcribe.GetVocabulary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeGetVocabularyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeGetVocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.GetVocabulary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeGetVocabulary<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetVocabulary']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeGetVocabularyMutationOptions<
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

export function getPostXAmzTargetTranscribeGetVocabularyFilterMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.GetVocabularyFilter',
    '/#X-Amz-Target=Transcribe.GetVocabularyFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeGetVocabularyFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeGetVocabularyFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.GetVocabularyFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeGetVocabularyFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.GetVocabularyFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeGetVocabularyFilterMutationOptions<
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

export function getPostXAmzTargetTranscribeListCallAnalyticsCategoriesMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListCallAnalyticsCategories',
    '/#X-Amz-Target=Transcribe.ListCallAnalyticsCategories',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListCallAnalyticsCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListCallAnalyticsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.ListCallAnalyticsCategories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListCallAnalyticsCategories<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsCategories']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListCallAnalyticsCategoriesMutationOptions<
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

export function getPostXAmzTargetTranscribeListCallAnalyticsJobsMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListCallAnalyticsJobs',
    '/#X-Amz-Target=Transcribe.ListCallAnalyticsJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListCallAnalyticsJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListCallAnalyticsJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListCallAnalyticsJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListCallAnalyticsJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListCallAnalyticsJobsMutationOptions<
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

export function getPostXAmzTargetTranscribeListLanguageModelsMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListLanguageModels',
    '/#X-Amz-Target=Transcribe.ListLanguageModels',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListLanguageModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListLanguageModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.ListLanguageModels'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListLanguageModels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListLanguageModels']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListLanguageModelsMutationOptions<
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

export function getPostXAmzTargetTranscribeListMedicalTranscriptionJobsMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs',
    '/#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListMedicalTranscriptionJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListMedicalTranscriptionJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListMedicalTranscriptionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListMedicalTranscriptionJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListMedicalTranscriptionJobsMutationOptions<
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

export function getPostXAmzTargetTranscribeListMedicalVocabulariesMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListMedicalVocabularies',
    '/#X-Amz-Target=Transcribe.ListMedicalVocabularies',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListMedicalVocabulariesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListMedicalVocabulariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.ListMedicalVocabularies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListMedicalVocabularies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListMedicalVocabularies']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListMedicalVocabulariesMutationOptions<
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

export function getPostXAmzTargetTranscribeListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListTagsForResource',
    '/#X-Amz-Target=Transcribe.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetTranscribeListTranscriptionJobsMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListTranscriptionJobs',
    '/#X-Amz-Target=Transcribe.ListTranscriptionJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListTranscriptionJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListTranscriptionJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.ListTranscriptionJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListTranscriptionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListTranscriptionJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListTranscriptionJobsMutationOptions<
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

export function getPostXAmzTargetTranscribeListVocabulariesMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListVocabularies',
    '/#X-Amz-Target=Transcribe.ListVocabularies',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListVocabulariesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListVocabulariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.ListVocabularies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListVocabularies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListVocabularies']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListVocabulariesMutationOptions<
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

export function getPostXAmzTargetTranscribeListVocabularyFiltersMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.ListVocabularyFilters',
    '/#X-Amz-Target=Transcribe.ListVocabularyFilters',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeListVocabularyFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeListVocabularyFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.ListVocabularyFilters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeListVocabularyFilters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.ListVocabularyFilters']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeListVocabularyFiltersMutationOptions<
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

export function getPostXAmzTargetTranscribeStartCallAnalyticsJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.StartCallAnalyticsJob',
    '/#X-Amz-Target=Transcribe.StartCallAnalyticsJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeStartCallAnalyticsJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeStartCallAnalyticsJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.StartCallAnalyticsJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeStartCallAnalyticsJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartCallAnalyticsJob']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeStartCallAnalyticsJobMutationOptions<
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

export function getPostXAmzTargetTranscribeStartMedicalTranscriptionJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob',
    '/#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeStartMedicalTranscriptionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeStartMedicalTranscriptionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeStartMedicalTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeStartMedicalTranscriptionJobMutationOptions<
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

export function getPostXAmzTargetTranscribeStartTranscriptionJobMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.StartTranscriptionJob',
    '/#X-Amz-Target=Transcribe.StartTranscriptionJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeStartTranscriptionJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeStartTranscriptionJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.StartTranscriptionJob'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeStartTranscriptionJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.StartTranscriptionJob']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeStartTranscriptionJobMutationOptions<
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

export function getPostXAmzTargetTranscribeTagResourceMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.TagResource',
    '/#X-Amz-Target=Transcribe.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeTagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeTagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.TagResource']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetTranscribeTagResourceMutationOptions<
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

export function getPostXAmzTargetTranscribeUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.UntagResource',
    '/#X-Amz-Target=Transcribe.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeUntagResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeUntagResourceMutationOptions<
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

export function getPostXAmzTargetTranscribeUpdateCallAnalyticsCategoryMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory',
    '/#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeUpdateCallAnalyticsCategoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeUpdateCallAnalyticsCategoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeUpdateCallAnalyticsCategory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeUpdateCallAnalyticsCategoryMutationOptions<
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

export function getPostXAmzTargetTranscribeUpdateMedicalVocabularyMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.UpdateMedicalVocabulary',
    '/#X-Amz-Target=Transcribe.UpdateMedicalVocabulary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeUpdateMedicalVocabularyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeUpdateMedicalVocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeUpdateMedicalVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']>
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
                (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateMedicalVocabulary']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeUpdateMedicalVocabularyMutationOptions<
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

export function getPostXAmzTargetTranscribeUpdateVocabularyMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.UpdateVocabulary',
    '/#X-Amz-Target=Transcribe.UpdateVocabulary',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeUpdateVocabularyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeUpdateVocabularyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.UpdateVocabulary'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeUpdateVocabulary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabulary']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeUpdateVocabularyMutationOptions<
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

export function getPostXAmzTargetTranscribeUpdateVocabularyFilterMutationKey() {
  return [
    '#X-Amz-Target=Transcribe.UpdateVocabularyFilter',
    '/#X-Amz-Target=Transcribe.UpdateVocabularyFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetTranscribeUpdateVocabularyFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTranscribeUpdateVocabularyFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Transcribe.UpdateVocabularyFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTranscribeUpdateVocabularyFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Transcribe.UpdateVocabularyFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetTranscribeUpdateVocabularyFilterMutationOptions<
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
