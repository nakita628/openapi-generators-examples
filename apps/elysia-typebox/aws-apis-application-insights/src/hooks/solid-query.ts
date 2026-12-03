import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateApplicationMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.CreateApplication',
    '/#X-Amz-Target=EC2WindowsBarleyService.CreateApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceCreateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.CreateApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceCreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateApplication']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceCreateApplicationMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateComponentMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.CreateComponent',
    '/#X-Amz-Target=EC2WindowsBarleyService.CreateComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceCreateComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.CreateComponent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceCreateComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateComponent']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceCreateComponentMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateLogPatternMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
    '/#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceCreateLogPatternMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceCreateLogPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceCreateLogPattern<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceCreateLogPatternMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteApplicationMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication',
    '/#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDeleteApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDeleteApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDeleteApplicationMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteComponentMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
    '/#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDeleteComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDeleteComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceDeleteComponentMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern',
    '/#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDeleteLogPattern<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDeleteLogPatternMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeApplicationMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDescribeApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDescribeApplication<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeApplicationMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDescribeComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDescribeLogPattern<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeLogPatternMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeObservationMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeObservationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDescribeObservationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDescribeObservation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeObservationMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDescribeProblem<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
    '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceListApplicationsMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListApplicationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceListApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.ListApplications'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceListApplications<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListApplications']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceListApplicationsMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceListComponentsMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListComponentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceListComponentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.ListComponents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceListComponents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListComponents']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceListComponentsMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceListConfigurationHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceListConfigurationHistoryMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceListLogPatternSets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternSetsMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternsMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceListLogPatterns<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceListLogPatternsMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceListProblemsMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListProblems',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListProblems',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListProblemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceListProblemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.ListProblems'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceListProblems<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListProblems']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceListProblemsMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource',
    '/#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.TagResource',
    '/#X-Amz-Target=EC2WindowsBarleyService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UntagResource',
    '/#X-Amz-Target=EC2WindowsBarleyService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateApplicationMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication',
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceUpdateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceUpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceUpdateApplicationMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent',
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceUpdateComponent<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent']['post']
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
    const mutationDefaults = getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration',
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfigurationMutationOptions<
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

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternMutationKey() {
  return [
    '#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern',
    '/#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern',
    'POST',
  ] as const
}

export function getPostXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetEC2WindowsBarleyServiceUpdateLogPattern<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']>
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
                (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern']['post']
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
      getPostXAmzTargetEC2WindowsBarleyServiceUpdateLogPatternMutationOptions<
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
