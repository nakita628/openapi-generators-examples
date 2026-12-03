import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSBudgetServiceGatewayCreateBudgetKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayCreateNotificationKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayCreateSubscriberKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDeleteBudgetKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDeleteNotificationKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeBudgetKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayUpdateBudgetKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayUpdateNotificationKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification'] as const
}

export function getXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberKey() {
  return ['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber'] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayCreateBudget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']>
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateNotificationMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification',
    '/#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayCreateNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayCreateNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayCreateNotificationMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateSubscriberMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber',
    '/#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateSubscriberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayCreateSubscriberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayCreateSubscriber<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']>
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayCreateSubscriberMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDeleteBudget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']>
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteNotificationMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayDeleteNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDeleteNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDeleteNotificationMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDeleteSubscriber<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']>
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeBudget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']>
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']>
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayExecuteBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayUpdateBudget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']>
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateNotificationMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
    '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateNotificationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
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
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayUpdateNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayUpdateNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayUpdateNotificationMutationOptions<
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

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberMutationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber',
    '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSBudgetServiceGatewayUpdateSubscriber<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']>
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
                (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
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
      getPostXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberMutationOptions<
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
