import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetEC2WindowsBarleyServiceCreateApplicationKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceCreateComponentKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceCreateLogPatternKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDeleteApplicationKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDeleteComponentKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDescribeApplicationKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDescribeComponentKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
  ] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDescribeObservationKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDescribeProblemKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceListApplicationsKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.ListApplications'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceListComponentsKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.ListComponents'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceListLogPatternsKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceListProblemsKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.ListProblems'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceTagResourceKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.TagResource'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceUntagResourceKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.UntagResource'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceUpdateApplicationKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceUpdateComponentKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration'] as const
}

export function getXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternKey() {
  return ['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern'] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateApplicationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.CreateApplication',
    '/#X-Amz-Target=EC2WindowsBarleyService.CreateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceCreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceCreateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.CreateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateComponentKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.CreateComponent',
    '/#X-Amz-Target=EC2WindowsBarleyService.CreateComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceCreateComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceCreateComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.CreateComponent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateLogPatternKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
    '/#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceCreateLogPattern<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceCreateLogPatternKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteApplicationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication',
    '/#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDeleteApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDeleteApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteComponentKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
    '/#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDeleteComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDeleteComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern',
    '/#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDeleteLogPattern<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeApplicationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDescribeApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDescribeApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDescribeComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDescribeLogPattern<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeObservationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDescribeObservation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDescribeObservationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDescribeProblem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListApplicationsKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceListApplications<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceListApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.ListApplications'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListComponentsKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceListComponents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceListComponentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.ListComponents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceListConfigurationHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceListLogPatternSets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternsKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceListLogPatterns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListProblemsKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListProblems',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListProblems',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceListProblems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceListProblemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.ListProblems'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceTagResourceKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.TagResource',
    '/#X-Amz-Target=EC2WindowsBarleyService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UntagResource',
    '/#X-Amz-Target=EC2WindowsBarleyService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateApplicationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication',
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceUpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceUpdateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent',
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceUpdateComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration',
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern',
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern',
    'POST',
  ] as const
}

export function usePostXAmzTargetEC2WindowsBarleyServiceUpdateLogPattern<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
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
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
