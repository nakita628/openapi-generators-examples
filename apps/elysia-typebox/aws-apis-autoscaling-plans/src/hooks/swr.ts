import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlans<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanKey() {
  return [
    '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan',
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan',
    'POST',
  ] as const
}

export function usePostXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlan<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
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
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
