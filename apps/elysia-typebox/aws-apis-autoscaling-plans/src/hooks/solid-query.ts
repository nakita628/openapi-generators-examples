import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanKey() {
  return ['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan'] as const
}

export function getXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanKey() {
  return ['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan'] as const
}

export function getXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
  ] as const
}

export function getXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansKey() {
  return ['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans'] as const
}

export function getXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData',
  ] as const
}

export function getXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanKey() {
  return ['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan'] as const
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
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
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanMutationOptions<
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

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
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
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanMutationOptions<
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

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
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
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesMutationOptions<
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

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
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
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansMutationOptions<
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

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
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
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataMutationOptions<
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

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanMutationKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan',
    'POST',
  ] as const
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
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
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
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
                (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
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
      getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanMutationOptions<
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
