import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSShineFrontendService20170701CreateParallelDataKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701DeleteParallelDataKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701DeleteTerminologyKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701GetParallelDataKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701GetTerminologyKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701ImportTerminologyKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701ListLanguagesKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701ListParallelDataKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701ListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701ListTerminologiesKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701TagResourceKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701TranslateDocumentKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701TranslateTextKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701UntagResourceKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource'] as const
}

export function getXAmzTargetAWSShineFrontendService20170701UpdateParallelDataKey() {
  return ['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData'] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701CreateParallelDataMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701CreateParallelDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701CreateParallelDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701CreateParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701CreateParallelDataMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701DeleteParallelDataMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701DeleteParallelDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701DeleteParallelDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701DeleteParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701DeleteParallelDataMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701DeleteTerminologyMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701DeleteTerminologyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701DeleteTerminologyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701DeleteTerminology<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701DeleteTerminologyMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701GetParallelDataMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701GetParallelDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701GetParallelDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701GetParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701GetParallelDataMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701GetTerminologyMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701GetTerminologyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701GetTerminologyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701GetTerminology<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701GetTerminologyMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701ImportTerminologyMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701ImportTerminologyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701ImportTerminologyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701ImportTerminology<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701ImportTerminologyMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701ListLanguagesMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListLanguagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701ListLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701ListLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701ListLanguagesMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701ListParallelDataMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListParallelDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701ListParallelDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701ListParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701ListParallelDataMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701ListTerminologiesMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListTerminologiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701ListTerminologiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701ListTerminologies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701ListTerminologiesMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701StartTextTranslationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701StopTextTranslationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.TagResource',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701TagResourceMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701TranslateDocumentMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701TranslateDocumentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701TranslateDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701TranslateDocument<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701TranslateDocumentMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701TranslateTextMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701TranslateTextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701TranslateTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701TranslateText<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701TranslateTextMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701UntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSShineFrontendService20170701UpdateParallelDataMutationKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSShineFrontendService20170701UpdateParallelDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSShineFrontendService20170701UpdateParallelDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSShineFrontendService20170701UpdateParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
      >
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
                (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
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
      getPostXAmzTargetAWSShineFrontendService20170701UpdateParallelDataMutationOptions<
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
