import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSShineFrontendService20170701CreateParallelDataKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701CreateParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShineFrontendService20170701CreateParallelDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.CreateParallelData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701DeleteParallelDataKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701DeleteParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShineFrontendService20170701DeleteParallelDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.DeleteParallelData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701DeleteTerminologyKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701DeleteTerminology<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701DeleteTerminologyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.DeleteTerminology'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.DescribeTextTranslationJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701GetParallelDataKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701GetParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701GetParallelDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.GetParallelData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701GetTerminologyKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701GetTerminology<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701GetTerminologyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.GetTerminology'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701ImportTerminologyKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701ImportTerminology<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701ImportTerminologyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.ImportTerminology'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListLanguagesKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701ListLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701ListLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.ListLanguages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListParallelDataKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701ListParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701ListParallelDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.ListParallelData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShineFrontendService20170701ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListTerminologiesKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701ListTerminologies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701ListTerminologiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.ListTerminologies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.ListTextTranslationJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701StartTextTranslationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.StartTextTranslationJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701StopTextTranslationJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.StopTextTranslationJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701TagResourceKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.TagResource',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701TranslateDocumentKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701TranslateDocument<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701TranslateDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.TranslateDocument'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701TranslateTextKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701TranslateText<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701TranslateTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.TranslateText'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701UntagResourceKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSShineFrontendService20170701UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSShineFrontendService20170701UpdateParallelDataKey() {
  return [
    '#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData',
    '/#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSShineFrontendService20170701UpdateParallelData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSShineFrontendService20170701UpdateParallelDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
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
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSShineFrontendService_20170701.UpdateParallelData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
