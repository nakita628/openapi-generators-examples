import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayCreateBudget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayCreateBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateNotificationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification',
    '/#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayCreateNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayCreateNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.CreateNotification'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayCreateSubscriberKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber',
    '/#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayCreateSubscriber<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayCreateSubscriberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDeleteBudget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteNotificationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDeleteNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDeleteNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DeleteNotification'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDeleteSubscriber<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeBudget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionHistories'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeBudgets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification',
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayExecuteBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget',
    '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayUpdateBudget<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction',
    '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateNotificationKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
    '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayUpdateNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayUpdateNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.UpdateNotification'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberKey() {
  return [
    '#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber',
    '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSBudgetServiceGatewayUpdateSubscriber<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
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
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
